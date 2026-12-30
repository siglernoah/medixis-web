import { audiences } from "@/lib/site";

const points = [
  { title: "You pay the supplier, not us", body: "The supplier or importer named on your quote invoices you directly. Medixis never sends you a bill." },
  { title: "We show what we earn", body: "Every quote shows the commission the supplier pays us, for every option, so you can judge each one fairly." },
  { title: "No obligation", body: "If none of the options suit you, you simply don’t go ahead." },
];

export default function Paid() {
  return (
    <section aria-labelledby="paid-title" className="border-y border-line bg-mist py-[clamp(4.5rem,10vw,8rem)]">
      <div className="container-content grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <p className="text-small font-semibold text-muted">How we get paid</p>
          <h2 id="paid-title" className="mt-4 text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02]">
            Free for clinics. Suppliers pay us when a deal completes.
          </h2>
          <p className="mt-6 max-w-[34rem] text-lead text-body">
            When you buy through Medixis, the supplier pays us a commission. That is our only income, and we say so up front because you deserve to know where our money comes from.
          </p>
        </div>
        <ul className="divide-y divide-line self-end border-y border-line">
          {points.map((p) => (
            <li key={p.title} className="py-6">
              <h3 className="text-[1.25rem] leading-snug">{p.title}</h3>
              <p className="mt-2 text-body">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-content mt-16 md:mt-20">
        <h3 className="text-small font-semibold text-muted">Who we help</h3>
        <ul className="mt-4 flex flex-col gap-x-10 gap-y-2 font-serif text-[clamp(1.75rem,3.6vw,2.75rem)] leading-tight text-ink md:flex-row md:flex-wrap md:items-baseline">
          {audiences.map((a) => <li key={a.title}>{a.title}</li>)}
          <li className="text-muted line-through decoration-[0.06em]" aria-label="Not public tenders">Public tenders</li>
        </ul>
        <p className="mt-4 max-w-xl text-muted">We work with small private clinics and private hospitals. We don’t take part in public tenders or government procurement.</p>
      </div>
    </section>
  );
}
