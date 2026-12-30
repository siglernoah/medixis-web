import Link from "next/link";
import Faq from "@/components/Faq";
import { faqs, homeFaqQuestions } from "@/lib/site";
import QuoteForm from "./QuoteForm";

export default function RequestSection() {
  const short = homeFaqQuestions.map((q) => faqs.find((f) => f.q === q)).filter(Boolean) as { q: string; a: string }[];
  return (
    <section id="request" aria-labelledby="request-title" className="scroll-mt-16 border-t border-line bg-mist py-[clamp(4.5rem,10vw,8rem)]">
      <div className="container-content grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <h2 id="request-title" className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]">Request quotes.</h2>
          <p className="mt-4 max-w-lg text-lead text-body">
            Tell us what you need. We reply within two working days.{" "}
            <Link href="/services/" className="whitespace-nowrap font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">What’s in your quote</Link>
          </p>
          <div className="mt-8"><QuoteForm /></div>
        </div>
        <div className="lg:pt-2">
          <h3 className="font-serif text-[1.75rem] font-normal leading-tight">Questions clinics ask</h3>
          <div className="mt-6"><Faq items={short} compact /></div>
        </div>
      </div>
    </section>
  );
}
