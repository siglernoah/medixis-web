import Link from "next/link";
import QuoteCompare from "./QuoteCompare";

const facts = [
  { title: "Free for clinics", body: "Suppliers pay our commission." },
  { title: "Vetted suppliers", body: "Checked before we introduce them." },
  { title: "Reply within two working days", body: "From one named contact." },
];

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-14 pt-8 md:pb-20 md:pt-14">
      <div className="container-content grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-raised px-3 py-1.5 text-small text-ink">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-turquoise" />
            For private clinics and hospitals in Nigeria
          </p>
          <h1 id="hero-title" className="mt-6 text-[clamp(2.75rem,5.6vw,4.75rem)] leading-[1.02]">
            Better equipment quotes.<br />
            <span className="text-accent">Free for clinics.</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-lead text-body">
            Tell us what your clinic needs. We find and vet suppliers, collect their quotes, and you choose.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="#request" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 font-semibold text-white transition-colors duration-[var(--dur-fast)] hover:bg-accent-strong">
              Request quotes
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </Link>
            <Link href="#equipment" className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/20 px-7 font-semibold text-ink transition-colors duration-[var(--dur-fast)] hover:border-ink/50">
              See what we source
            </Link>
          </div>
        </div>
        <QuoteCompare />
      </div>

      <div className="container-content mt-12 md:mt-16">
        <ul className="grid overflow-hidden rounded-[var(--radius-panel)] border border-line bg-paper-raised sm:grid-cols-3">
          {facts.map((f, i) => (
            <li key={f.title} className={`flex items-start gap-3 p-5 md:p-6 ${i ? "border-t border-line sm:border-l sm:border-t-0" : ""}`}>
              <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="10" cy="10" r="8.25" /><path d="M6.6 10.3l2.2 2.2 4.6-5" />
              </svg>
              <span>
                <span className="block font-display font-semibold leading-snug text-ink">{f.title}</span>
                <span className="block text-[0.9375rem] text-muted">{f.body}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
