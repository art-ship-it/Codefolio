import { isAdmin } from "@/lib/auth";
import AdminStudio from "./studio";
import LoginForm from "./login-form";
export default async function AdminPage() {
  if (await isAdmin()) return <AdminStudio />;
  return <main className="admin-login"><a href="/" className="admin-back">← Back to Codefolio</a><section className="login-panel"><div className="login-mark" aria-label="Codefolio mark">⌘</div><span className="eyebrow">PRIVATE WORKSPACE</span><h1>Welcome<br/><em>back.</em></h1><p>Your projects, all in one place.</p><LoginForm/><small>AUTHORISED ACCESS ONLY</small></section></main>;
}
