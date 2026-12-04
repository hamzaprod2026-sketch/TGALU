import {
  Clock,
  Factory,
  Ruler,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Reveal } from "@/hooks/use-reveal";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Qualité des matériaux",
    description:
      "Profilés, vitrages et quincailleries sélectionnés auprès de grands fabricants européens, pour des performances qui durent.",
  },
  {
    icon: Sparkles,
    title: "Finitions haut de gamme",
    description:
      "Thermolaquage, anodisation, joints soignés : chaque pièce est contrôlée avant livraison et pose.",
  },
  {
    icon: Clock,
    title: "Respect des délais",
    description:
      "Planification industrielle et pilotage de chantier rigoureux, pour tenir les échéances de vos opérations.",
  },
  {
    icon: Factory,
    title: "Capacité industrielle",
    description:
      "Des moyens de production dimensionnés pour les grands volumes, les chantiers d'envergure et les livraisons échelonnées.",
  },
  {
    icon: Users,
    title: "Accompagnement dédié",
    description:
      "Un interlocuteur unique, des ingénieurs d'études et des équipes de pose expérimentées, du chiffrage à la réception.",
  },
  {
    icon: Ruler,
    title: "Solutions sur mesure",
    description:
      "Chaque projet est étudié, calculé et fabriqué à la mesure de son architecture — jamais de solution standardisée par défaut.",
  },
];

export function Benefits() {
  return (
    <section className="bg-background">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 md:py-32">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-steel">
            <span className="h-px w-10 bg-steel" aria-hidden />
            Nos engagements
          </p>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
            Ce que les grands projets attendent d'un partenaire.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={(index % 3) * 100}>
              <article className="border-t border-line pt-8">
                <benefit.icon
                  className="h-6 w-6 text-steel"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
