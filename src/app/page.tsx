import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Showcase from "@/components/home/Showcase";
import HowItWorks from "@/components/home/HowItWorks";
import Paid from "@/components/home/Paid";
import People from "@/components/home/People";
import RequestSection from "@/components/home/RequestSection";
import StickyCta from "@/components/home/StickyCta";

export const metadata: Metadata = {
  title: { absolute: "Medixis — Better equipment quotes. Free for clinics." },
  description:
    "Vetted medical equipment quotes for private clinics and hospitals, fast and free. Suppliers pay Medixis a commission, not you, and you always make the final choice.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Showcase />
      <HowItWorks />
      <Paid />
      <People />
      <RequestSection />
      <StickyCta />
    </>
  );
}
