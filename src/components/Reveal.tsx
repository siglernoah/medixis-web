type Props = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
};

// Fade + small rise when scrolled into view. Pure CSS + one shared observer (RevealObserver).
// Visible without JavaScript, and instant under reduced motion.
export default function Reveal({ children, delay = 0, className, as: Tag = "div" }: Props) {
  return (
    <Tag data-reveal="" className={className} style={delay ? ({ "--d": `${delay}s` } as React.CSSProperties) : undefined}>
      {children}
    </Tag>
  );
}
