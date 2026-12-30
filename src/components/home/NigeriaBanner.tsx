import Link from "next/link";
import { WhatsAppIcon, waLink } from "@/components/nigeria/whatsapp";
import { nigeria } from "@/content/nigeria";

/** Slim homepage banner for our current buyer market: points Nigerian clinics to the offer on About. */
export default function NigeriaBanner() {
  return (
    <section aria-labelledby="nigeria-banner" className="border-b border-ink/10 bg-white">
      <div className="container-content flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="flex gap-4">
          <span aria-hidden="true" className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-turquoise shadow-[0_0_0_6px_rgb(0_166_188/0.15)]" />
          <div>
            <p className="eyebrow">For private clinics in Nigeria</p>
            <h2 id="nigeria-banner" className="mt-1 text-[clamp(1.25rem,2vw,1.6rem)] leading-snug">{nigeria.title}</h2>
            <p className="mt-1 text-[1rem] text-muted">Free comparison from vetted suppliers, with the warranty, installation and service in writing.</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
          <Link href="/about/#nigeria" className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-6 font-semibold text-white hover:bg-ink/85">
            See the offer →
          </Link>
          <a href={waLink("Hello Medixis, I would like equipment options for my clinic in Nigeria.")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/20 px-6 font-semibold text-ink hover:border-ink/50">
            <WhatsAppIcon /> WhatsApp us<span className="sr-only"> (opens WhatsApp)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
