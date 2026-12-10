import { NextRequest, NextResponse } from "next/server";
import { createSession, sessionCookie } from "@/lib/auth";
export async function GET(request: NextRequest) {
  const password = request.nextUrl.searchParams.get("password") || "";
  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD || !process.env.SESSION_SECRET) return NextResponse.redirect(new URL("/admin?error=login", request.url));
  const response = NextResponse.redirect(new URL("/admin", request.url));
  response.cookies.set(sessionCookie, createSession(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 60 * 60 * 24 * 7 });
  return response;
}
