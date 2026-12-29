"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";

type FormState = "idle" | "sending" | "success" | "error";
const inputClass = "mt-2 w-full rounded-md border border-white/10 bg-[#101216] px-3.5 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-accent/60 focus:ring-1 focus:ring-accent/30";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    setMessage("");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const result: { message?: string } = await response.json();
      if (!response.ok) throw new Error(result.message ?? "We couldn’t send your message. Please try again.");
      setState("success");
      setMessage(result.message ?? "Your message has been delivered.");
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return <form onSubmit={submit} className="border border-white/10 bg-[#1c222b] p-5 sm:p-7" noValidate={false}>
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="text-xs font-medium text-foreground">Name <span className="text-accent">*</span><input name="name" autoComplete="name" required minLength={2} maxLength={100} className={inputClass} placeholder="Your name" /></label>
      <label className="text-xs font-medium text-foreground">Email <span className="text-accent">*</span><input name="email" type="email" autoComplete="email" required maxLength={254} className={inputClass} placeholder="you@example.com" /></label>
      <label className="text-xs font-medium text-foreground">What do you need help with?<select name="needHelpWith" className={inputClass} defaultValue=""><option value="">Choose one</option><option>Business problem</option><option>Product idea</option><option>Existing system</option><option>Not sure yet</option></select></label>
      <label className="text-xs font-medium text-foreground">Project type<select name="projectType" className={inputClass} defaultValue=""><option value="">Choose one</option><option>Website or landing page</option><option>Web application</option><option>Mobile app development (iOS &amp; Android)</option><option>Backend or API</option><option>Workflow automation</option><option>Dashboard or management system</option><option>Existing product improvement</option><option>Other</option></select></label>
      <label className="text-xs font-medium text-foreground sm:col-span-2">Budget (optional)<input name="budget" type="text" maxLength={100} autoComplete="off" className={inputClass} placeholder="Enter your budget" /></label>
      <label className="text-xs font-medium text-foreground sm:col-span-2">Project description <span className="text-accent">*</span><textarea name="description" required minLength={10} maxLength={5000} rows={5} className={`${inputClass} resize-y`} placeholder="What are you trying to solve or build?" /></label>
      <div className="hidden" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    </div>
    <button type="submit" disabled={state === "sending"} className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-md bg-accent px-5 text-sm font-semibold text-[#101216] transition-colors hover:bg-[#edbe8e] disabled:cursor-wait disabled:opacity-70">{state === "sending" ? <>Sending <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /></> : <>Send enquiry <ArrowRight size={16} aria-hidden="true" /></>}</button>
    <p role="status" aria-live="polite" className={`mt-4 min-h-5 text-sm ${state === "error" ? "text-[#ff9d91]" : state === "success" ? "text-accent" : "text-muted"}`}>{message}</p>
  </form>;
}
