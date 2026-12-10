"use client";
import { useState, type FormEvent } from "react";
export default function LoginForm(){
 const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);setError("");const response=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password})});const data=await response.json();setBusy(false);if(!response.ok){setError(data.error||"Unable to sign in.");return;}window.location.href="/admin";}
 return <form onSubmit={submit}><label htmlFor="password">ADMIN PASSWORD</label><input id="password" type="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={e=>setPassword(e.target.value)} required/><button disabled={busy}>{busy?"Signing in…":"Enter studio"} <span>↗</span></button>{error&&<p role="alert" style={{color:"#e7a38d",fontSize:12}}>{error}</p>}</form>;
}
