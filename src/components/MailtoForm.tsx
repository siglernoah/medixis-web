"use client";
import { useState } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

/**
 * Every form on the site goes through here.
 * - If site.formEndpoint is set (a free form service such as Formspree), the answers are sent straight
 *   to the Medixis inbox and the visitor sees a confirmation. If sending fails, it falls back to email.
 * - Otherwise the visitor's email app opens with the answers filled in, addressed to site.email.
 */
export default function MailtoForm({ subject, children, className = "" }: { subject: string; children: React.ReactNode; className?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "mailto" | "error">("idle");
  const direct = Boolean(site.formEndpoint);

  const collect = (form: HTMLFormElement) => {
    const data = new FormData(form);
    const fields: Record<string, string> = {};
    data.forEach((_, key) => {
      if (fields[key] !== undefined) return;
      const val = data.getAll(key).filter((v) => typeof v === "string" && v).join(", ");
      if (val) fields[key] = val;
    });
    return fields;
  };

  const openMail = (fields: Record<string, string>) => {
    const body = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = collect(form);
    if (!direct) { openMail(fields); setState("mailto"); return; }
    setState("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: subject, ...fields }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      form.reset();
    } catch {
      setState("error");
      openMail(fields);
    }
  };

  const message = {
    idle: direct
      ? "Your request is sent straight to the Medixis team."
      : "Submitting opens your email app with your request filled in, addressed to the Medixis team.",
    sending: "Sending…",
    sent: `Thank you. Your request has reached the Medixis team, and we will reply by email.`,
    mailto: `Your email app should now open with the request filled in. If it doesn't, email us directly at ${site.email}.`,
    error: `We couldn't send that just now, so your email app should open instead. You can also email ${site.email}.`,
  }[state];

  return (
    <form onSubmit={onSubmit} className={className}>
      {children}
      <p role="status" className="mt-4 text-small text-muted">
        {message}{" "}See our <Link href="/privacy/" className="underline underline-offset-2 hover:text-ink">privacy policy</Link> for how we handle your details.
      </p>
    </form>
  );
}
