import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import * as jose from "jose";

// ❗ REQUIRED: Add JWT_SECRET to your .env file (generate a secure random string)
const SECRET = process.env.JWT_SECRET;

// Input validation schema
const validateLoginInput = (email, password) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  // Validate email format
  if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
    throw new Error("Invalid email format");
  }
  
  // Validate password
  if (!password || typeof password !== 'string' || password.length < 8 || password.length > 128) {
    throw new Error("Invalid password");
  }
  
  // Sanitize inputs
  return {
    email: email.toLowerCase().trim(),
    password: password
  };
};

function logSecurityEvent(event, details, request = null) {
  const logEntry = {
    timestamp: new Date().toISOString(),
    event,
    details,
    ip: request?.ip || request?.headers?.get("x-forwarded-for") || 'unknown',
    userAgent: request?.headers?.get("user-agent") || 'unknown',
  };
  
  if (process.env.NODE_ENV === 'production') {
    console.log('AUTH_SECURITY_EVENT:', JSON.stringify(logEntry));
  } else {
    console.warn('Auth Security Event:', logEntry);
  }
}

// Simple in-memory rate limiting
const rateLimitMap = new Map();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function checkRateLimit(ip) {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;
  
  if (!rateLimitMap.has(ip)) {
    rateLimitMap.set(ip, []);
  }
  
  const attempts = rateLimitMap.get(ip);
  // Remove old attempts outside the window
  const recentAttempts = attempts.filter(time => time > windowStart);
  rateLimitMap.set(ip, recentAttempts);
  
  return recentAttempts.length < MAX_ATTEMPTS;
}

function recordAttempt(ip) {
  const now = Date.now();
  const attempts = rateLimitMap.get(ip) || [];
  attempts.push(now);
  rateLimitMap.set(ip, attempts);
}

export async function POST(request) {
  let validatedInput = null;
  
  try {
    // Get client IP for rate limiting
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               '127.0.0.1';

    // Check rate limit
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { message: "Too many login attempts. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    
    // Validate and sanitize input
    try {
      validatedInput = validateLoginInput(body.email, body.password);
    } catch (validationError) {
      recordAttempt(ip);
      logSecurityEvent('invalid_login_input', { 
        error: validationError.message,
        providedEmail: body.email ? 'provided' : 'missing',
        providedPassword: body.password ? 'provided' : 'missing'
      }, request);
      
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    const { email, password } = validatedInput;

    // Find user with limited fields for security
    const user = await prisma.user.findUnique({ 
      where: { email },
      select: {
        id: true,
        email: true,
        name: true,
        password: true
      }
    });

    if (!user) {
      recordAttempt(ip);
      // Use consistent timing to prevent user enumeration
      await bcrypt.compare("dummy-password", "$2b$12$dummy.hash.to.prevent.timing.attacks.against.user.enumeration");
      
      logSecurityEvent('login_attempt_invalid_user', { 
        attempted_email: email 
      }, request);
      
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      recordAttempt(ip);
      logSecurityEvent('login_attempt_invalid_password', { 
        user_id: user.id,
        email: user.email 
      }, request);
      
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Successful login
    logSecurityEvent('successful_login', { 
      user_id: user.id,
      email: user.email 
    }, request);

    const token = await new jose.SignJWT({ 
      id: user.id, 
      email: user.email, 
      name: user.name 
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("1h")
      .sign(new TextEncoder().encode(SECRET));

    // Don't send password in response
    const userResponse = {
      id: user.id,
      email: user.email,
      name: user.name
    };

    const response = NextResponse.json(
      { message: "User logged in", user: userResponse },
      { status: 200 }
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 3600,
      path: "/", // Explicit path for security
    });

    return response;
  } catch (error) {
    // Log error securely without exposing details
    const errorId = crypto.randomUUID();
    
    logSecurityEvent('login_system_error', { 
      error_id: errorId,
      error_type: error.constructor.name,
      attempted_email: validatedInput?.email || 'unknown'
    }, request);
    
    // Log full error details server-side only
    console.error(`Login error [${errorId}]:`, error);
    
    return NextResponse.json(
      { message: "Authentication failed" },
      { status: 500 }
    );
  }
}
