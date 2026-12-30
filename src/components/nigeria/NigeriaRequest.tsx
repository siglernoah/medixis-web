"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { Input, Select, TextArea } from "@/components/Field";
import { site } from "@/lib/site";
import { nigeria } from "@/content/nigeria";
import { WhatsAppIcon, waLink } from "./whatsapp";

/**
 * Nigeria request form. The site has no backend, so a request is sent from the visitor's own phone:
 * "Send on WhatsApp" opens WhatsApp with the request written out, addressed to Medixis;
 * "Send by email" opens their email app instead. Nothing is stored by the website.
 */
export default function NigeriaRequest() {
  const form = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState<"" | "whatsapp" | "email">("");

  const compose = () => {
    const d = new FormData(form.current!);
    const line = (label: string, key: string) => (d.get(key) ? `${label}: ${d.get(key)}` : "");
    return [
      "Hello Medixis, I would like equipment options for my clinic.",
      "",
      line("Clinic", "clinic"),
      line("Contact name", "name"),
      line("Phone / WhatsApp", "phone"),
      line("Email", "email"),
      line("City", "city"),
      line("Equipment needed", "equipment"),
      line("Timeline", "timeline"),
    ].filter((l, i) => l || i === 1).join("\n");
  };

  const send = (via: "whatsapp" | "email") => {
    const f = form.current!;
    if (!f.reportValidity()) return;
    const text = compose();
    if (via === "whatsapp") window.open(waLink(text), "_blank", "noopener");
    else window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Nigeria equipment request")}&body=${encodeURIComponent(text)}`;
    setSent(via);
  };

  return (
    <form ref={form} onSubmit={(e) => { e.preventDefault(); send("whatsapp"); }} className="rounded-[var(--radius-panel)] border border-ink/10 bg-white p-5 sm:p-8" noValidate={false}>
      <h3 id="request-form" className="text-h3">Request your options</h3>
      <p className="mt-2 text-[1rem] text-muted">Free and no obligation. Fields marked required are needed to prepare your options.</p>
      <fieldset className="mt-6 grid gap-5 md:grid-cols-2" aria-labelledby="request-form">
        <Input label="Clinic name" name="clinic" required autoComplete="organization" />
        <Input label="Contact name" name="name" required autoComplete="name" />
        <Input label="Phone / WhatsApp" name="phone" type="tel" required autoComplete="tel" />
        <Input label="Email (optional)" name="email" type="email" autoComplete="email" />
        <Input label="City" name="city" required autoComplete="address-level2" />
        <Select label="Rough timeline" name="timeline" options={nigeria.timelines} />
        <TextArea label="Equipment needed" name="equipment" required className="md:col-span-2" hint="What you need and how many. Add any model or specification you already have in mind." />
      </fieldset>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 font-semibold text-white transition-colors hover:bg-ink/85 sm:w-auto">
          <WhatsAppIcon /> Send on WhatsApp
        </button>
        <button type="button" onClick={() => send("email")} className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-ink/20 px-6 font-semibold text-ink hover:border-ink/50 sm:w-auto">
          Send by email
        </button>
      </div>
      <p role="status" className="mt-4 text-small text-muted">
        {sent === "whatsapp" && "WhatsApp should now open with your request written out. Press send in WhatsApp to reach us."}
        {sent === "email" && `Your email app should now open with your request filled in. If it doesn't, email ${site.email}.`}
        {!sent && <>Your request opens in WhatsApp or your email app, addressed to Medixis. See our <Link href="/privacy/" className="underline underline-offset-2 hover:text-ink">privacy policy</Link>.</>}
      </p>
    </form>
  );
}
