import heroImg from "@/assets/hero.jpg";
import { Reveal } from "@/hooks/use-reveal";

const facts = [
  { value: "Aluminium · Acier · PVC", label: "Trois matériaux maîtrisés" },
  { value: "Sur mesure", label: "Étude, fabrication, installation" },
  { value: "Tout le Maroc", label: "Du projet résidentiel au grand chantier" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden">
      <img
        src={heroImg}
        alt="Façade vitrée premium réalisée par Infinite Aluminium"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/25" />

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-12 pt-40 md:pb-16">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-steel md:text-xs">
            <span className="h-px w-10 bg-steel" aria-hidden />
            Filiale de TGCC — Menuiserie aluminium, acier &amp; PVC
          </p>

          <h1 className="mt-7 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-6xl lg:text-7xl">
            La menuiserie à la hauteur de vos{" "}
            <span className="text-metallic">projets les plus ambitieux</span>.
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Infinite Aluminium conçoit, fabrique et installe des menuiseries
            sur mesure — fenêtres, portes, façades vitrées et murs rideaux —
            pour les promoteurs immobiliers, architectes et entreprises BTP les
            plus exigeants.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="bg-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-primary-foreground transition-opacity hover:opacity-85"
            >
              Demander un devis
            </a>
            <a
              href="#realisations"
              className="border border-line px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-secondary"
            >
              Découvrir nos réalisations
            </a>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-16 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.value}>
                <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-foreground">
                  {fact.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground md:text-sm">
                  {fact.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
