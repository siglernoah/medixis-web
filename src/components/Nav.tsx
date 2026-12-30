"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import Logo from "./Logo";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-[var(--dur-fast)] ${
        scrolled || open ? "border-line bg-paper/95 backdrop-blur-md" : "border-transparent bg-paper"
      }`}
    >
      <nav aria-label="Main" className="container-content relative flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex min-h-11 items-center" aria-label="Medixis home">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-8 text-[0.9375rem] lg:flex">
          {nav.map((item) => {
            const active = !item.href.includes("#") && pathname?.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`transition-colors duration-[var(--dur-fast)] hover:text-ink ${active ? "text-ink underline decoration-accent decoration-2 underline-offset-8" : "text-muted"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/#request"
          className="hidden min-h-11 items-center rounded-full bg-accent px-5 text-[0.9375rem] font-semibold text-white transition-colors duration-[var(--dur-fast)] hover:bg-accent-strong lg:inline-flex"
        >
          Request quotes
        </Link>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
        <span className="intro-line" aria-hidden="true" />
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-paper lg:hidden">
        <ul className="container-content flex flex-col py-4">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="block py-3 font-serif text-[1.75rem] leading-tight text-ink">
                {item.label}
              </Link>
            </li>
          ))}
          <li className="mt-4 border-t border-line pt-6">
            <Link href="/#request" className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-semibold text-white">
              Request quotes
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
