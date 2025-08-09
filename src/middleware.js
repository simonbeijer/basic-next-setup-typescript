import { NextResponse } from "next/server";
import { verifyAuth } from "./lib/auth";

export async function middleware(request) {
    const token = request.cookies.get("token")?.value;
    const { pathname } = request.nextUrl;
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               '127.0.0.1';

    // Structured security logging
    const logContext = {
        timestamp: new Date().toISOString(),
        ip: ip,
        pathname: pathname,
        method: request.method,
        userAgent: request.headers.get('user-agent')?.slice(0, 200), // Truncate for security
        hasToken: !!token,
    };

    console.info('[MIDDLEWARE-ACCESS]', logContext);

    if (pathname === "/") {
        return NextResponse.next();
    }

    if (pathname === "/login") {
        if (token) {
            try {
                await verifyAuth(token);
                return NextResponse.redirect(new URL("/dashboard", request.url));
            } catch (error) {
                console.warn('[MIDDLEWARE-AUTH-WARNING]', {
                    ...logContext,
                    message: 'Invalid token detected on login page',
                    action: 'token_validation_failed'
                });
            }
        }
        return NextResponse.next();
    }

    if (!token) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    try {
        await verifyAuth(token);
        return NextResponse.next();
    } catch (error) {
        console.error('[MIDDLEWARE-AUTH-ERROR]', {
            ...logContext,
            message: 'Authentication failed - redirecting to login',
            action: 'redirect_to_login',
            errorType: error.constructor.name
        });
        return NextResponse.redirect(new URL("/login", request.url));
    }
}

export const config = {
    matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
