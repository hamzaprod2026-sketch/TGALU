import { Reveal } from "@/hooks/use-reveal";

const keywords = [
  "Fenêtres aluminium",
  "Portes",
  "Façades vitrées",
  "Murs rideaux",
  "Vérandas",
  "Structures acier",
  "Menuiserie PVC",
  "Grands chantiers",
];

const stats = [
  { value: "TGCC", label: "Filiale d'un groupe de référence du BTP au Maroc" },
  { value: "100 %", label: "Projets étudiés et fabriqués sur mesure" },
  { value: "3", label: "Matériaux maîtrisés : aluminium, acier, PVC" },
  { value: "360°", label: "De l'étude technique à l'installation finale" },
];

const points = [
  "L'adossement à TGCC : la solidité financière et organisationnelle d'un grand groupe de construction.",
  "Une capacité de production industrielle dimensionnée pour les grands volumes et les chantiers d'envergure.",
  "Une rigueur d'exécution issue des standards des grands projets BTP.",
];

export function Credibility() {
  return (
    <section id="groupe" className="bg-paper text-paper-foreground">
      <div className="overflow-hidden border-b border-foreground/10 py-5">
        <div className="marquee-track flex w-max whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
              {keywords.map((keyword) => (
                <span
                  key={`${copy}-${keyword}`}
                  className="flex items-center font-display text-sm font-semibold uppercase tracking-[0.28em] text-paper-muted-foreground"
                >
                  <span className="px-6">{keyword}</span>
                  <span className="h-1.5 w-1.5 rotate-45 bg-foreground/25" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-7xl gap-16 px-6 py-24 md:py-32 lg:grid-cols-2">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-paper-muted-foreground">
            <span className="h-px w-10 bg-paper-muted-foreground" aria-hidden />
            Positionnement
          </p>
          <h2 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            La force industrielle de TGCC,{" "}
            <span className="text-paper-muted-foreground">
              l'exigence d'un spécialiste.
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-paper-muted-foreground md:text-lg">
            Filiale de TGCC, l'un des premiers groupes de construction du
            Maroc, Infinite Aluminium réunit la capacité d'exécution d'un
            grand groupe et le savoir-faire pointu d'un spécialiste de la
            menuiserie aluminium, acier et PVC.
          </p>

          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex gap-4">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-paper-foreground"
                  aria-hidden
                />
                <p className="text-sm leading-relaxed text-paper-muted-foreground md:text-base">
                  {point}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150}>
          <div className="grid h-full grid-cols-1 gap-px border border-foreground/10 bg-foreground/10 sm:grid-cols-2">
            {stats.map((stat) => (
              <div
                key={stat.value}
                className="flex flex-col justify-between gap-8 bg-paper p-8 transition-colors hover:bg-paper-muted"
              >
                <span className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
                  {stat.value}
                </span>
                <p className="text-sm leading-relaxed text-paper-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
