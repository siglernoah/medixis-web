import type { Metadata, Viewport } from "next";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/fraunces/400.css";
import "./globals.css";
import { site } from "@/lib/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Medixis — Better equipment quotes. Free for clinics.", template: "%s — Medixis" },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: "Medixis",
    url: site.url,
    title: "Medixis — Better equipment quotes. Free for clinics.",
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Medixis — Better equipment quotes. Free for clinics." }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#f6f2ec", width: "device-width", initialScale: 1 };

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  description: site.description,
  address: { "@type": "PostalAddress", addressCountry: site.countryCode },
  areaServed: "Europe",
  logo: `${site.url}/icon.svg`,
  founder: { "@type": "Person", name: "Jonas Jorgensen", jobTitle: "Founder & CEO" },
  sameAs: site.social.map((s) => s.url),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks JS as available (for scroll reveals) and plays the short intro once per visit. */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){var h=document.documentElement;h.classList.add('js');try{if(!sessionStorage.getItem('mx-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){sessionStorage.setItem('mx-intro','1');h.classList.add('intro');setTimeout(function(){h.classList.remove('intro')},1000)}}catch(e){}})();` }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
