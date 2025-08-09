import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import * as jose from "jose";

// ❗ REQUIRED: Add JWT_SECRET to your .env file (generate a secure random string)  
const SECRET = process.env.JWT_SECRET;

export async function GET() {
  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  try {
    const { payload } = await jose.jwtVerify(
      token,
      new TextEncoder().encode(SECRET)
    );
    return NextResponse.json({ user: payload }, { status: 200 });
  } catch (error) {
    // Structured security logging without sensitive data
    console.error('[AUTH-USER-ERROR]', {
      timestamp: new Date().toISOString(),
      message: 'User authentication failed',
      errorType: error.constructor.name,
    });
    
    return NextResponse.json(
      { user: null, message: "Invalid token" },
      { status: 401 }
    );
  }
}
