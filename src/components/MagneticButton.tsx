import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light" | "bright" | "ghost";
  className?: string;
};

// Plain button-style link (the old magnetic effect was removed with the animation library).
const styles = {
  primary: "bg-accent text-white hover:bg-accent-strong",
  secondary: "border border-ink/20 text-ink hover:border-ink/50",
  light: "on-light bg-white text-ink hover:bg-white/85",
  bright: "bg-turquoise text-ink hover:bg-white",
  ghost: "border border-white/25 text-white hover:border-white/60",
};

export default function MagneticButton({ href, children, variant = "primary", className = "" }: Props) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-semibold transition-colors duration-[var(--dur-fast)] ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
