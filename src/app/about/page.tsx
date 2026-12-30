import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import WhereWeWork from "@/components/about/WhereWeWork";
import ContactDiagram from "@/components/about/ContactDiagram";
import { WhatsAppIcon, waLink } from "@/components/nigeria/whatsapp";
import { nigeria } from "@/content/nigeria";
import Reveal from "@/components/Reveal";
import { asset, site, mission, standFor, threeSides, vision, whoWeAre, whyMedixis } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who Medixis is and what we stand for: a founder-led sourcing partner that finds and vets equipment quotes for private clinics and hospitals, free for clinics.",
  alternates: { canonical: "/about/" },
};

/** Shared "story" layout: eyebrow + heading top-left, text in the right-hand column. */
function StoryHead({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <Reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="text-h2 mt-4 max-w-[20ch]">{title}</h2>
    </Reveal>
  );
}

/** Shows [bracketed] text as a "still to confirm" placeholder, without the brackets. */
function Bracketed({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/).map((part, i) =>
        part.startsWith("[") ? <span key={i} className="todo" title="To confirm before launch">{part.slice(1, -1)}</span> : part,
      )}
    </>
  );
}

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Medixis"
        title="Healthcare supply chains can work better."
        lead="Clinics shouldn't have to chase suppliers and compare quotes on their own. We do that legwork for free. Suppliers pay us, and the clinic always decides."
      />

      {/* WHO WE ARE — centred, with the with/without diagram */}
      <section aria-labelledby="who-we-are" className="pb-[var(--spacing-chapter)]">
        <div className="container-content">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Who we are</p>
            <h2 id="who-we-are" className="text-h2 mx-auto mt-4 max-w-[20ch]">A sourcing partner that works for the clinic.</h2>
          </Reveal>
          <div className="mx-auto mt-10 max-w-2xl space-y-6 text-center">
            <Reveal><p className="text-lead text-ink">{whoWeAre.lead}</p></Reveal>
            {whoWeAre.intro.map((para, i) => (
              <Reveal key={i} delay={0.04 * (i + 1)}><p className="text-body">{para}</p></Reveal>
            ))}
          </div>
          <Reveal className="mx-auto my-16 max-w-3xl border-y border-ink/15 py-12 text-center">
            <p className="eyebrow">{whoWeAre.perspective.eyebrow}</p>
            <p className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] text-ink">{whoWeAre.perspective.title}</p>
          </Reveal>
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            {whoWeAre.approach.map((para, i) => (
              <Reveal key={i} delay={0.04 * i}><p className="text-body">{para}</p></Reveal>
            ))}
          </div>
          <ContactDiagram />
        </div>
      </section>

      {/* WHAT WE STAND FOR — navy, large */}
      <section aria-labelledby="values" className="chapter navy on-dark">
        <div className="container-content">
          <Reveal className="max-w-4xl">
            <p className="eyebrow">Our principles</p>
            <h2 id="values" className="text-h1 mt-4">What we stand for.</h2>
            <p className="mt-8 text-[clamp(1.25rem,1.9vw,1.6rem)] leading-relaxed text-ink">{standFor.intro}</p>
            <p className="mt-8 font-display text-[clamp(1.5rem,2.4vw,2.1rem)] italic leading-snug text-ink">{standFor.holdUs}</p>
          </Reveal>

          <ol className="mt-20 border-t border-ink/15">
            {standFor.principles.map((pr, i) => (
              <Reveal as="li" key={pr.title} className="grid gap-6 border-b border-ink/15 py-12 md:grid-cols-[7rem_1fr] lg:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12 lg:py-16">
                <span className="text-outline font-display text-[clamp(3.5rem,6vw,5.5rem)] leading-none text-white/70" aria-hidden="true">{i + 1}</span>
                <h3 className="text-[clamp(1.75rem,2.6vw,2.4rem)] leading-tight">
                  <span className="sr-only">{i + 1}. </span>{pr.title}
                </h3>
                <div className="md:col-start-2 lg:col-start-auto">
                  <p className="text-lead text-ink">{pr.body}</p>
                  <p className="mt-6 border-l-2 border-turquoise pl-5 text-body">
                    <span className="font-semibold text-white">In practice: </span><Bracketed text={pr.practice} />
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal className="mx-auto mt-24 max-w-3xl text-center">
            <p className="eyebrow">{standFor.why.title}</p>
            <p className="mt-6 font-display text-[clamp(1.5rem,2.5vw,2.15rem)] leading-[1.35] text-ink">{standFor.why.body}</p>
          </Reveal>
        </div>
      </section>

      {/* MISSION & VISION — photo left, text right, story style */}
      <section aria-labelledby="mission" className="chapter">
        <div className="container-content grid items-start gap-12 md:grid-cols-2 md:gap-16">
          <Reveal className="aspect-[4/3] overflow-hidden rounded-[var(--radius-panel)] md:sticky md:top-28">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/images/team-outreach.webp")} alt="Three members of the Medixis team in a meeting around a conference table, with an outreach strategy plan on the whiteboard" loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </Reveal>
          <div>
            <StoryHead id="mission" eyebrow="Our mission & vision" title="Why we do this, and where we're going." />
            <div className="mt-10 space-y-10">
              {[
                { label: "Mission", ...mission },
                { label: "Vision", ...vision },
              ].map((m, i) => (
                <Reveal key={m.label} delay={i * 0.06} className="border-t border-ink/15 pt-6">
                  <h3 className="text-small font-semibold text-muted">{m.label}</h3>
                  <p className="text-lead mt-3 text-ink">{m.statement}</p>
                  <p className="mt-3 text-body">{m.why}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY MEDIXIS — navy */}
      <section aria-labelledby="why" className="chapter navy on-dark">
        <div className="container-content">
          <StoryHead id="why" eyebrow="Why Medixis" title="What working with us is like." />
          <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {whyMedixis.map((w, i) => (
              <Reveal as="li" key={w.title} delay={i * 0.05} className="border-t border-ink/15 pt-6">
                <h3 className="text-h3">{w.title}</h3>
                <p className="mt-3 text-muted">{w.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* THREE SIDES — white */}
      <section aria-labelledby="sides" className="chapter">
        <div className="container-content">
          <StoryHead id="sides" eyebrow="How Medixis is built" title="Three sides, one network." />
          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {threeSides.map((t, i) => (
              <Reveal as="li" key={t.title} delay={i * 0.06} className="flex flex-col justify-between rounded-[var(--radius-panel)] border border-ink/10 p-8">
                <div>
                  <span className="text-small font-semibold text-accent" aria-hidden="true">0{i + 1}</span>
                  <h3 className="mt-4 text-h3">{t.title}</h3>
                  <p className="mt-3 text-muted">{t.body}</p>
                </div>
                <Link href={t.href} className="mt-8 inline-flex min-h-11 items-center font-semibold text-accent hover:text-accent-strong">{t.cta} →</Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <WhereWeWork />

      {/* NIGERIA — short offer for private clinics in our target market */}
      <section id="nigeria" aria-labelledby="nigeria-title" className="chapter scroll-mt-16">
        <div className="container-content grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">{nigeria.eyebrow}</p>
            <h2 id="nigeria-title" className="text-h2 mt-4 max-w-[18ch]">{nigeria.title}</h2>
            <p className="mt-5 max-w-md font-semibold text-ink">{nigeria.positioning}</p>
            <p className="mt-3 max-w-md text-muted">{nigeria.pitch}</p>
            <a href={waLink("Hello Medixis, I would like equipment options for my clinic in Nigeria.")} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 font-semibold text-white hover:bg-ink/85 sm:w-auto">
              <WhatsAppIcon /> WhatsApp {site.whatsapp}<span className="sr-only"> (opens WhatsApp)</span>
            </a>
          </Reveal>
          <ul className="grid gap-4">
            {nigeria.offer.map((o, i) => (
              <Reveal as="li" key={o.title} delay={i * 0.06} className="flex gap-4 rounded-[var(--radius-panel)] border border-ink/10 p-6">
                <svg aria-hidden="true" viewBox="0 0 20 20" className="h-6 w-6 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="10" cy="10" r="8.5" strokeWidth="1.5" /><path d="M6.5 10.2l2.4 2.4 4.6-5" />
                </svg>
                <div>
                  <h3 className="text-[1.25rem] leading-tight">{o.title}</h3>
                  <p className="mt-2 text-[1rem] text-muted">{o.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
