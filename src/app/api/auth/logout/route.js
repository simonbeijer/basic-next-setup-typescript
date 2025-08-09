import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  try {
    cookies().delete("token");
    return NextResponse.json({ message: "User logged out" }, { status: 200 });
  } catch (error) {
    // Structured security logging without sensitive data
    console.error('[AUTH-LOGOUT-ERROR]', {
      timestamp: new Date().toISOString(),
      message: 'Logout attempt failed',
      errorType: error.constructor.name,
    });
    
    return NextResponse.json(
      { message: "An error occurred during logout. Please try again." },
      { status: 500 }
    );
  }
}