import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";

const NAV = [
  { to: "/about", label: "About" },
  { to: "/work", label: "Work" },
  { to: "/experience", label: "Experience" },
  { to: "/writing", label: "Writing" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-sm">
      <div className="container-site flex h-14 items-center justify-between">
        <Link to="/" className="text-sm font-medium tracking-tight" onClick={() => setOpen(false)}>
          Vivaan Gulati
        </Link>
        <nav aria-label="Primary" className="hidden gap-8 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <button
          className="text-sm md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="container-site border-t border-border pb-8 pt-4 md:hidden">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="display block border-b border-border py-4 text-4xl"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border">
      <div className="container-site flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <p className="text-sm font-medium">Vivaan Gulati</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-6 text-sm text-muted-foreground">
          <Link to="/about" className="hover:text-foreground">About</Link>
          <Link to="/work" className="hover:text-foreground">Work</Link>
          <Link to="/writing" className="hover:text-foreground">Writing</Link>
          <a href="https://www.linkedin.com/in/vivaangulatidubai/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground" aria-label="Vivaan Gulati on LinkedIn">Vivaan Gulati</a>
        </nav>
      </div>
      <div className="container-site pb-10 text-xs text-muted-foreground">© 2026 Vivaan Gulati</div>
    </footer>
  );
}

export function Placeholder({ label, ratio = "aspect-[4/3]", className = "" }: { label: string; ratio?: string; className?: string }) {
  return (
    <div role="img" aria-label={`Placeholder: ${label}`} className={`hatch relative ${ratio} w-full ${className}`}>
      <span className="eyebrow absolute bottom-3 left-3">{label}</span>
    </div>
  );
}

export function Section({ label, title, children }: { label?: string; title?: string; children: ReactNode }) {
  return (
    <section className="container-site grid gap-6 border-t border-border py-16 md:grid-cols-12 md:gap-12 md:py-24">
      <div className="md:col-span-4">
        {label && <p className="eyebrow mb-3">{label}</p>}
        {title && <h2 className="display text-4xl md:text-5xl">{title}</h2>}
      </div>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

export function PageHero({ eyebrow, title, subtitle, meta }: { eyebrow?: string; title: string; subtitle?: string; meta?: string[] }) {
  return (
    <section className="container-site pb-16 pt-20 md:pb-24 md:pt-32">
      {eyebrow && <p className="eyebrow reveal mb-6">{eyebrow}</p>}
      <h1 className="display reveal max-w-5xl text-5xl md:text-8xl">{title}</h1>
      {subtitle && (
        <p className="reveal mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl" style={{ animationDelay: "120ms" }}>
          {subtitle}
        </p>
      )}
      {meta && (
        <ul className="reveal mt-12 flex flex-wrap gap-x-10 gap-y-2 border-t border-border pt-5" style={{ animationDelay: "220ms" }}>
          {meta.map((m) => (
            <li key={m} className="eyebrow">{m}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="max-w-2xl space-y-5 text-[1.0625rem] leading-relaxed text-foreground/85">{children}</div>;
}

export function NextLink({ to, label }: { to: string; label: string }) {
  return (
    <div className="container-site border-t border-border pt-16">
      <p className="eyebrow mb-4">Next</p>
      <Link to={to} className="display text-4xl transition-opacity hover:opacity-60 md:text-6xl">
        {label} →
      </Link>
    </div>
  );
}

export function meta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
