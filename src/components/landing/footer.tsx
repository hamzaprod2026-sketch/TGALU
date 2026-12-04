export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center bg-primary font-display text-sm font-extrabold tracking-tight text-primary-foreground">
            IA
          </span>
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-foreground">
              Infinite Aluminium
            </p>
            <p className="text-xs text-muted-foreground">
              Filiale de TGCC — Menuiserie aluminium, acier &amp; PVC
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-3">
          <a
            href="#groupe"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Le groupe
          </a>
          <a
            href="#realisations"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Réalisations
          </a>
          <a
            href="#expertise"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Expertise
          </a>
          <a
            href="#contact"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Contact
          </a>
        </nav>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Infinite Aluminium. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
