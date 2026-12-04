import { Reveal } from "@/hooks/use-reveal";

const steps = [
  {
    number: "01",
    title: "Étude & conseil",
    description:
      "Analyse du projet, relevés sur site et préconisations techniques : matériaux, performances, gammes et budget.",
  },
  {
    number: "02",
    title: "Conception technique",
    description:
      "Plans d'exécution, calculs de structure et choix précis des profilés, vitrages et quincailleries, en lien avec l'équipe de maîtrise d'œuvre.",
  },
  {
    number: "03",
    title: "Fabrication industrielle",
    description:
      "Production en atelier, contrôle qualité de chaque pièce et traçabilité, dans une organisation pensée pour les grands volumes.",
  },
  {
    number: "04",
    title: "Installation & suivi",
    description:
      "Pose par des équipes dédiées, contrôle final, levée des réserves et service après-vente : la livraison ne marque pas la fin de l'engagement.",
  },
];

export function Process() {
  return (
    <section id="process" className="bg-paper text-paper-foreground">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 md:py-32">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-paper-muted-foreground">
            <span className="h-px w-10 bg-paper-muted-foreground" aria-hidden />
            Méthode
          </p>
          <h2 className="mt-6 max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Un process maîtrisé, de l'étude à la réception.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 120}>
              <article className="border-t border-foreground/15 pt-8">
                <span className="font-display text-5xl font-extrabold tracking-tight text-foreground/20">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper-muted-foreground">
                  {step.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
