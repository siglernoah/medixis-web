import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import NigeriaRequest from "@/components/nigeria/NigeriaRequest";
import { WhatsAppIcon, waLink } from "@/components/nigeria/whatsapp";
import { site } from "@/lib/site";
import { nigeria } from "@/content/nigeria";

export const metadata: Metadata = {
  title: "Nigeria: medical equipment you can trust",
  description:
    "For private clinics and hospitals in Nigeria: free, no-obligation comparison of equipment from vetted suppliers, with the warranty, installation and service in writing before you pay.",
  alternates: { canonical: "/nigeria/" },
};

const WA_HELLO = "Hello Medixis, I would like equipment options for my clinic.";

function Check() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-6 w-6 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="10" r="8.5" strokeWidth="1.5" />
      <path d="M6.5 10.2l2.4 2.4 4.6-5" />
    </svg>
  );
}

export default function Nigeria() {
  return (
    <>
      {/* 1 — headline, pitch and the two ways to start */}
      <PageHeader
        eyebrow={nigeria.eyebrow}
        title={nigeria.title}
        lead={<><span className="block font-semibold text-white">{nigeria.positioning}</span><span className="mt-3 block">{nigeria.pitch}</span></>}
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href="#request" className="on-light inline-flex min-h-12 w-full items-center justify-center rounded-full bg-white px-7 font-semibold text-ink hover:bg-white/85 sm:w-auto">Request options</a>
          <a href={waLink(WA_HELLO)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/40 px-7 font-semibold text-white hover:border-white sm:w-auto">
            <WhatsAppIcon /> WhatsApp us<span className="sr-only"> (opens WhatsApp)</span>
          </a>
        </div>
      </PageHeader>

      {/* 2 — the offer */}
      <section aria-labelledby="offer" className="pb-[var(--spacing-chapter)]">
        <div className="container-content">
          <Reveal>
            <p className="eyebrow">The offer</p>
            <h2 id="offer" className="text-h2 mt-4 max-w-[20ch]">Built so you know what you are buying.</h2>
          </Reveal>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {nigeria.offer.map((o, i) => (
              <Reveal as="li" key={o.title} delay={i * 0.06} className="flex gap-4 rounded-[var(--radius-panel)] border border-ink/10 p-6 md:flex-col md:p-8">
                <Check />
                <div>
                  <h3 className="text-[1.375rem] leading-tight">{o.title}</h3>
                  <p className="mt-2 text-[1rem] text-muted">{o.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 3 — how it works */}
      <section aria-labelledby="steps" className="chapter navy on-dark">
        <div className="container-content">
          <Reveal>
            <p className="eyebrow">How it works</p>
            <h2 id="steps" className="text-h2 mt-4 max-w-[18ch]">Three steps, no cost to you.</h2>
          </Reveal>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {nigeria.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.06} className="border-t border-ink/15 pt-6">
                <span className="text-small font-semibold text-turquoise" aria-hidden="true">0{i + 1}</span>
                <h3 className="mt-3 text-xl"><span className="sr-only">Step {i + 1}: </span>{s.title}</h3>
                <p className="mt-2 text-[1rem] text-muted">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 4 — request */}
      <section id="request" aria-labelledby="request-title" className="chapter scroll-mt-16">
        <div className="container-content grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <p className="eyebrow">Get started</p>
            <h2 id="request-title" className="text-h2 mt-4 max-w-[14ch]">Tell us what your clinic needs.</h2>
            <p className="mt-5 max-w-md text-muted">Prefer to just message us? WhatsApp works best for most clinics.</p>
            <a href={waLink(WA_HELLO)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-white hover:bg-ink/85">
              <WhatsAppIcon /> WhatsApp {site.whatsapp}<span className="sr-only"> (opens WhatsApp)</span>
            </a>
            <p className="mt-6 text-small text-muted">
              Or email <a href={`mailto:${site.email}`} className="underline underline-offset-2 hover:text-ink">{site.email}</a>.
            </p>
          </div>
          <NigeriaRequest />
        </div>
      </section>
    </>
  );
}
