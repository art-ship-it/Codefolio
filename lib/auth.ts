import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "codefolio_admin";
function signature(value: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET is not configured.");
  return createHmac("sha256", secret).update(value).digest("hex");
}
export function createSession() {
  const payload = Buffer.from(JSON.stringify({ role: "admin", expires: Date.now() + 1000 * 60 * 60 * 24 * 7 })).toString("base64url");
  return payload + "." + signature(payload);
}
export function verifySession(value?: string) {
  if (!value) return false;
  const [payload, supplied] = value.split(".");
  if (!payload || !supplied) return false;
  const expected = signature(payload);
  const a = Buffer.from(supplied); const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    return data.role === "admin" && data.expires > Date.now();
  } catch { return false; }
}
export async function isAdmin() {
  const jar = await cookies();
  return verifySession(jar.get(COOKIE)?.value);
}
export const sessionCookie = COOKIE;
