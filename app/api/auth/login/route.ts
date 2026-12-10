import { NextRequest, NextResponse } from "next/server";
import { createSession, sessionCookie } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const { password } = await request.json();
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || typeof password !== "string" || password.length > 200 || password !== expected) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }
  if (!process.env.SESSION_SECRET) return NextResponse.json({ error: "Admin setup is incomplete. Add SESSION_SECRET in Vercel." }, { status: 503 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookie, createSession(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 60 * 60 * 24 * 7 });
  return response;
}
