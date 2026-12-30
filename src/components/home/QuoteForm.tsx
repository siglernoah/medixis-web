"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { asset, categories, equipmentTypes, site } from "@/lib/site";

/**
 * Quote request form. Posts JSON to the Cloudflare Pages Function at /api/quote
 * (functions/api/quote.js), which checks it and emails it to the Medixis inbox.
 * Spam protection: hidden honeypot field, minimum fill time, and Cloudflare Turnstile
 * when site.turnstileSiteKey is set. If the server can't be reached, the visitor is
 * offered email instead, so no request is lost.
 */
const timelines = ["As soon as possible", "Within 1 month", "Within 3 months", "Later, or just comparing"];
const endpoint = () => site.formEndpoint || asset("/api/quote");

type Errors = Record<string, string>;
type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; email: string } | { kind: "failed"; mailto: string };

declare global { interface Window { turnstile?: { reset: (el?: string | HTMLElement) => void } } }

function useTurnstile(formRef: React.RefObject<HTMLFormElement | null>) {
  // Load Cloudflare's script only once someone starts filling in the form (keeps the page light).
  useEffect(() => {
    if (!site.turnstileSiteKey) return;
    const form = formRef.current; if (!form) return;
    const load = () => {
      if (document.getElementById("cf-turnstile-js")) return;
      const s = document.createElement("script");
      s.id = "cf-turnstile-js"; s.async = true; s.defer = true;
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      document.head.appendChild(s);
    };
    form.addEventListener("focusin", load, { once: true });
    return () => form.removeEventListener("focusin", load);
  }, [formRef]);
}

function Field({ id, label, required, error, hint, children }: { id: string; label: string; required?: boolean; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-small font-semibold text-ink">
        {label}{!required && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-small text-muted">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-small font-semibold text-[#a3261b]"><span aria-hidden="true">!</span>{error}</p>}
    </div>
  );
}

const input = (err?: string) =>
  `mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-base text-ink transition-colors duration-[var(--dur-fast)] focus:outline-none focus:ring-2 focus:ring-accent/30 ${err ? "border-[#a3261b]" : "border-ink/20 hover:border-ink/40 focus:border-accent"}`;

const messages: Record<string, string> = {
  name: "Please tell us your name.",
  organisation: "Please tell us your clinic or hospital.",
  email: "Please enter a valid email address.",
  country: "Please tell us your country.",
  category: "Please choose a category.",
  details: "Please describe what you need (at least a few words).",
  timeline: "Please choose a timeline.",
};

export default function QuoteForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const started = useRef(Date.now());
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>({ kind: "idle" });
  const [category, setCategory] = useState("");
  useTurnstile(formRef);

  // Category chosen in the showcase (or via ?category=slug in the URL)
  useEffect(() => {
    const fromUrl = new URLSearchParams(location.search).get("category");
    if (fromUrl) {
      const match = categories.find((c) => c.slug === fromUrl);
      if (match) setCategory(match.title);
    }
    const on = (e: Event) => setCategory((e as CustomEvent<string>).detail);
    window.addEventListener("mx:category", on);
    return () => window.removeEventListener("mx:category", on);
  }, []);

  const validate = (form: HTMLFormElement) => {
    const errs: Errors = {};
    for (const el of Array.from(form.elements) as HTMLInputElement[]) {
      if (!el.name || !messages[el.name]) continue;
      const v = el.value.trim();
      if (el.required && !v) errs[el.name] = messages[el.name];
      else if (el.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) errs[el.name] = messages.email;
      else if (el.name === "details" && v && v.length < 10) errs[el.name] = messages.details;
    }
    return errs;
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    data.elapsed = String(Date.now() - started.current);
    data.page = location.pathname;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(
      ["name", "organisation", "email", "phone", "country", "city", "category", "details", "timeline", "financing"]
        .filter((k) => data[k]).map((k) => `${k}: ${data[k]}`).join("\n"),
    )}`;
    setState({ kind: "sending" });
    try {
      const res = await fetch(endpoint(), { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok) { setState({ kind: "sent", email: data.email }); form.reset(); setCategory(""); return; }
      if (res.status === 400 && body.errors) { setErrors(body.errors); setState({ kind: "idle" }); return; }
      throw new Error(String(res.status));
    } catch {
      setState({ kind: "failed", mailto });
      window.turnstile?.reset();
    }
  };

  if (state.kind === "sent") {
    return (
      <div role="status" className="rounded-[var(--radius-panel)] border border-line bg-white p-6 md:p-10">
        <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
          <svg width="20" height="20" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.2l2.3 2.3 4.7-5" /></svg>
        </span>
        <h3 className="mt-6 font-serif text-[2rem] font-normal leading-tight">Thank you. We have your request.</h3>
        <p className="mt-3 text-body">We’ll reply to <strong className="font-semibold text-ink">{state.email}</strong> within two working days.</p>
        <button type="button" onClick={() => setState({ kind: "idle" })} className="mt-6 font-semibold text-accent underline underline-offset-4">Send another request</button>
      </div>
    );
  }

  const err = (k: string) => errors[k];
  const describedBy = (k: string, hint?: boolean) => (err(k) ? `q-${k}-error` : hint ? `q-${k}-hint` : undefined);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-[var(--radius-panel)] border border-line bg-white p-5 sm:p-8" aria-describedby="q-required-note">
      <p id="q-required-note" className="text-small text-muted">All fields are required unless marked optional.</p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Field id="q-name" label="Your name" required error={err("name")}>
          <input id="q-name" name="name" required autoComplete="name" className={input(err("name"))} aria-invalid={!!err("name")} aria-describedby={describedBy("name")} />
        </Field>
        <Field id="q-organisation" label="Clinic or hospital" required error={err("organisation")}>
          <input id="q-organisation" name="organisation" required autoComplete="organization" className={input(err("organisation"))} aria-invalid={!!err("organisation")} aria-describedby={describedBy("organisation")} />
        </Field>
        <Field id="q-email" label="Email" required error={err("email")}>
          <input id="q-email" name="email" type="email" required autoComplete="email" inputMode="email" className={input(err("email"))} aria-invalid={!!err("email")} aria-describedby={describedBy("email")} />
        </Field>
        <Field id="q-phone" label="Phone or WhatsApp">
          <input id="q-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" className={input()} />
        </Field>
        <Field id="q-country" label="Country" required error={err("country")}>
          <input id="q-country" name="country" required defaultValue="Nigeria" autoComplete="country-name" className={input(err("country"))} aria-invalid={!!err("country")} aria-describedby={describedBy("country")} />
        </Field>
        <Field id="q-city" label="City">
          <input id="q-city" name="city" autoComplete="address-level2" className={input()} />
        </Field>
        <Field id="q-category" label="Category" required error={err("category")}>
          <select id="q-category" name="category" required value={category} onChange={(e) => setCategory(e.target.value)} className={input(err("category"))} aria-invalid={!!err("category")} aria-describedby={describedBy("category")}>
            <option value="" disabled>Select one</option>
            {equipmentTypes.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field id="q-timeline" label="When do you need it?" required error={err("timeline")}>
          <select id="q-timeline" name="timeline" required defaultValue="" className={input(err("timeline"))} aria-invalid={!!err("timeline")} aria-describedby={describedBy("timeline")}>
            <option value="" disabled>Select one</option>
            {timelines.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="q-details" label="What do you need?" required error={err("details")} hint="Quantities, any models you have in mind, and your budget if you have one.">
            <textarea id="q-details" name="details" required rows={4} className={`${input(err("details"))} resize-y`} aria-invalid={!!err("details")} aria-describedby={describedBy("details", true)} />
          </Field>
        </div>
        <label className="flex items-start gap-3 text-[0.9375rem] text-body sm:col-span-2">
          <input type="checkbox" name="financing" value="Yes" className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-accent)]" />
          <span>I may need financing. Please prepare the equipment documents a lender needs.</span>
        </label>
      </div>

      {/* Honeypot: hidden from people and screen readers; bots tend to fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
      </div>
      {site.turnstileSiteKey && <div className="cf-turnstile mt-5" data-sitekey={site.turnstileSiteKey} data-theme="light" data-size="flexible" />}

      {state.kind === "failed" && (
        <div role="alert" className="mt-6 rounded-xl border border-[#a3261b]/30 bg-[#fdf1ef] p-4 text-[0.9375rem] text-ink">
          <p className="font-semibold">We couldn’t send your request just now.</p>
          <p className="mt-1 text-body">Please try again in a moment, or <a href={state.mailto} className="font-semibold text-accent underline underline-offset-4">send it by email instead</a>. Your answers are kept.</p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={state.kind === "sending"} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-8 font-semibold text-white transition-colors duration-[var(--dur-fast)] hover:bg-accent-strong disabled:cursor-wait disabled:opacity-70">
          {state.kind === "sending" ? "Sending…" : "Send request"}
        </button>
        <p className="text-small text-muted">
          See our <Link href="/privacy/" className="underline underline-offset-2 hover:text-ink">privacy policy</Link> for how we handle your details.
        </p>
      </div>
      <p aria-live="polite" className="sr-only">{state.kind === "sending" ? "Sending your request" : ""}</p>
    </form>
  );
}
