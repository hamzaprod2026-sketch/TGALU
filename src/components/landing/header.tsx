import { useEffect, useState } from "react";

const links = [
  { href: "#groupe", label: "Le groupe" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#expertise", label: "Expertise" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-line bg-background/85 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 md:h-20">
        <a href="#" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center bg-primary font-display text-sm font-extrabold tracking-tight text-primary-foreground">
            IA
          </span>
          <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-foreground md:text-sm">
            Infinite Aluminium
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-primary-foreground transition-opacity hover:opacity-85"
        >
          Demander un devis
        </a>
      </div>
    </header>
  );
}
