import { Eye, EyeOff } from "lucide-react";
import RequiredMark from "../components/RequiredMark.jsx";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { completePasswordReset, requestPasswordReset } from "../services/api.js";

export default function PasswordResetPage({ reset = false }) {
  const location=useLocation();
  const [token]=useState(()=>new URLSearchParams(window.location.hash.slice(1)).get("token") || "");
  useEffect(()=>{if(reset && token) window.history.replaceState(null,"",window.location.pathname);},[reset,token]);
  const [email,setEmail]=useState(()=>typeof location.state?.email === "string" ? location.state.email : "");
  const [password,setPassword]=useState("");
  const [confirm,setConfirm]=useState("");
  const [showPassword,setShowPassword]=useState(false);
  const [showConfirm,setShowConfirm]=useState(false);
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");
  const [attempted,setAttempted]=useState(false);
  const [busy,setBusy]=useState(false);
  const submit=async(event)=>{
    event.preventDefault();setError("");setAttempted(true);
    if(reset ? (!password || !confirm) : !email.trim()) return;
    if(!reset && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {setError("Enter a valid email address.");return;}
    if(reset && password.length<6){setError("Password must contain at least 6 characters.");return;}
    if(reset && password!==confirm){setError("Passwords do not match.");return;}
    try{setBusy(true);if(reset){await completePasswordReset(token,password);setMessage("Your password has been updated. Please sign in.");}else{await requestPasswordReset(email);setMessage("If an account exists for this email address, we’ll send a reset link. Please check your inbox and spam folder. If you don’t receive it, check the spelling or try another email address.");}}
    catch(err){setError(err.message || "Something went wrong. Please try again.");}finally{setBusy(false);}
  };
  return <main className="mx-auto flex w-full max-w-lg flex-1 items-center px-4 py-10"><section className="w-full rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-9">
    <h1 className="text-2xl font-bold text-[var(--brand)]">{reset ? "Choose a new password" : "Forgot your password?"}</h1>
    <p className="mt-3 text-sm text-[var(--text-muted)]">{reset ? "Enter your new password below." : "Enter your email and we’ll send a reset link if an account exists."}</p>
    {message ? <p role="status" className="mt-5 rounded-xl bg-emerald-50 p-4 text-emerald-900">{message}</p> : <form onSubmit={submit} noValidate className="mt-6 space-y-4">
      {reset ? <>
        <label className="block font-semibold">New password <RequiredMark /><span className="relative mt-2 block"><input className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 pr-12" type={showPassword ? "text" : "password"} autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} minLength={6} required /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-[var(--text-muted)]" onClick={()=>setShowPassword(visible=>!visible)}>{showPassword ? <EyeOff size={19}/> : <Eye size={19}/>}</button></span>{attempted && !password && <span role="alert" className="mt-1 block text-sm font-normal text-red-600">New password is required.</span>}</label>
        <label className="block font-semibold">Confirm password <RequiredMark /><span className="relative mt-2 block"><input className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 pr-12" type={showConfirm ? "text" : "password"} autoComplete="new-password" value={confirm} onChange={e=>setConfirm(e.target.value)} required /><button type="button" aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"} className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-[var(--text-muted)]" onClick={()=>setShowConfirm(visible=>!visible)}>{showConfirm ? <EyeOff size={19}/> : <Eye size={19}/>}</button></span>{attempted && !confirm && <span role="alert" className="mt-1 block text-sm font-normal text-red-600">Confirm password is required.</span>}</label>
      </> : <label className="block font-semibold">Email address <RequiredMark /><input className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required />{attempted && !email.trim() && <span role="alert" className="mt-1 block text-sm font-normal text-red-600">Email address is required.</span>}</label>}
      {error && <p role="alert" className="text-rose-700">{error}</p>}
      <button disabled={busy || (reset && !token)} className="rounded-xl bg-[var(--brand)] px-5 py-3 font-semibold text-white disabled:opacity-50">{busy ? "Please wait…" : reset ? "Reset password" : "Send reset link"}</button>
      {reset && !token && <p className="text-sm">This link is missing or expired. <Link className="underline" to="/forgot-password">Request a new link</Link>.</p>}
    </form>}
    <Link className="mt-6 inline-block font-semibold text-[var(--brand)] underline" to="/account">Back to sign in</Link>
  </section></main>;
}
