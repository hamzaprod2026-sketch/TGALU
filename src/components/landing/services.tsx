import {
  AppWindow,
  Building2,
  Construction,
  DoorOpen,
  Layers,
  Sun,
} from "lucide-react";
import { Reveal } from "@/hooks/use-reveal";

const services = [
  {
    icon: AppWindow,
    title: "Fenêtres aluminium",
    description:
      "Coulissantes, oscillo-battantes, galandage : des Menuiseries performantes, étanches et parfaitement alignées avec l'architecture du projet.",
  },
  {
    icon: DoorOpen,
    title: "Portes & accès",
    description:
      "Portes d'entrée, portes techniques et serrurerie aluminium, associant robustesse, sécurité et qualité de finition.",
  },
  {
    icon: Building2,
    title: "Façades vitrées & murs rideaux",
    description:
      "Conception et pose de murs rideaux et façades structurées pour les bâtiments tertiaires et résidentiels de grande hauteur.",
  },
  {
    icon: Sun,
    title: "Vérandas & extensions vitrées",
    description:
      "Des espaces de vie supplémentaires, lumineux et confortables, dessinés sur mesure et intégrés à l'existant.",
  },
  {
    icon: Construction,
    title: "Structures & charpentes acier",
    description:
      "Calcul, fabrication et montage de structures acier pour les bâtiments industriels, logistiques et les ouvrages d'envergure.",
  },
  {
    icon: Layers,
    title: "Menuiserie PVC",
    description:
      "Une alternative performante en isolation thermique et acoustique, adaptée aux programmes résidentiels exigeants.",
  },
];

export function Services() {
  return (
    <section id="expertise" className="bg-paper text-paper-foreground">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 md:py-32">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-paper-muted-foreground">
            <span className="h-px w-10 bg-paper-muted-foreground" aria-hidden />
            Services &amp; expertise
          </p>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Trois matériaux, une même exigence d'exécution.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px border border-foreground/10 bg-foreground/10 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={(index % 3) * 100}>
              <article className="h-full bg-paper p-8 transition-colors hover:bg-paper-card">
                <service.icon
                  className="h-7 w-7 text-paper-muted-foreground"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <h3 className="mt-6 font-display text-xl font-bold tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper-muted-foreground">
                  {service.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
