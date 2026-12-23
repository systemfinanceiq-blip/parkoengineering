import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
export const Route=createFileRoute('/auth')({head:()=>({meta:[{title:'Admin Sign In | Parko Engineering'},{name:'robots',content:'noindex,nofollow'}]}),component:AuthPage});
function AuthPage(){
 const [email,setEmail]=useState('');const [message,setMessage]=useState('');const [busy,setBusy]=useState(false); const navigate=useNavigate();
 useEffect(()=>{supabase.auth.getUser().then(({data})=>{if(data.user) navigate({to:'/admin',replace:true});});},[navigate]);
 return <main className="min-h-screen grid place-items-center bg-background p-5"><form className="w-full max-w-md rounded-xl border border-border bg-card p-8 space-y-5" onSubmit={async e=>{e.preventDefault();setBusy(true);setMessage('');try{const {error}=await supabase.auth.signInWithOtp({email:email.trim(),options:{emailRedirectTo:window.location.origin+'/auth'}});if(error)throw error;setMessage('Check your email for your secure sign-in link. Only the two approved accounts can access the portal.');}catch{setMessage('The sign-in email could not be sent. Please try again.');}finally{setBusy(false);}}}>
 <p className="text-xs font-bold tracking-widest text-accent">PARKO P. ENGINEERING LTD</p><h1 className="font-display text-3xl font-bold">Admin Sign In</h1><p className="text-sm text-muted-foreground">Use your approved email address. No password is needed.</p>
 <label className="block">Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-md border border-input bg-background p-3" /></label>
 <button disabled={busy} className="w-full rounded-md bg-accent p-3 font-bold text-accent-foreground">{busy?'Sending…':'Send Sign-In Link'}</button>
 {message&&<p role="status" className="text-sm">{message}</p>}<Link to="/" className="block text-sm text-accent">Return to website</Link>
 </form></main>;
}
