import { isAdmin } from "@/lib/auth";
import AdminStudio from "./studio";
import Link from "next/link";
import { redirect } from "next/navigation";
export default async function AdminPage() {
  if (await isAdmin()) return <AdminStudio />;
  return <main className="admin-login"><Link href="/" className="admin-back">← Back to Codefolio</Link><section className="login-panel"><div className="login-mark">C.</div><span className="eyebrow">PRIVATE WORKSPACE</span><h1>Welcome<br/><em>back.</em></h1><p>Your projects, all in one place.</p><form action="/admin/login" method="get"><label htmlFor="password">ADMIN PASSWORD</label><input id="password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required/><button type="submit">Enter studio <span>↗</span></button></form><small>AUTHORISED ACCESS ONLY</small></section></main>;
}
