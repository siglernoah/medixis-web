import Link from "next/link";
import { team } from "@/lib/site";

const leads = ["Jonas Jorgensen", "Noah Sigler"];
const roles: Record<string, string> = { "Noah Sigler": "COO & Co-Founder" };

export default function People() {
  const people = team.filter((t) => leads.includes(t.name));
  return (
    <section aria-labelledby="people-title" className="py-[clamp(4.5rem,10vw,8rem)]">
      <div className="container-content grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:items-end lg:gap-20">
        <div>
          <h2 id="people-title" className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]">Who you deal with.</h2>
          <p className="mt-6 max-w-md text-lead text-body">
            Real people, not a portal. One of us handles your request from the first message to the final quote.
          </p>
          <p className="mt-6 max-w-md text-body">
            We check suppliers before we introduce them to you.{" "}
            <Link href="/standards/" className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
              How we vet suppliers
            </Link>
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-4 md:gap-6">
          {people.map((p) => (
            <li key={p.name}>
              <div className="overflow-hidden rounded-[var(--radius-panel)] bg-mist">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.photo} alt={`Portrait of ${p.name}`} width={800} height={1000} loading="lazy" decoding="async" className="aspect-[4/5] h-auto w-full object-cover" />
              </div>
              <h3 className="mt-4 text-[1.125rem] leading-snug md:text-[1.25rem]">{p.name}</h3>
              <p className="text-[0.9375rem] text-muted">{roles[p.name] ?? p.role}</p>
              <a href={`mailto:${p.email}`} className="mt-1 inline-block text-[0.8125rem] text-accent [overflow-wrap:anywhere] hover:underline sm:text-[0.875rem]">{p.email.replace("@", "\u200B@")}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
