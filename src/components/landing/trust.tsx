import { Check } from "lucide-react";
import atelierImg from "@/assets/atelier.jpg";
import { Reveal } from "@/hooks/use-reveal";

const items = [
  "Moyens de production industriels, dimensionnés pour les grands volumes",
  "Bureaux d'études intégrés : plans, calculs et notes techniques",
  "Équipes de pose expérimentées sur les chantiers de grande ampleur",
  "Standards de sécurité et de qualité hérités des grands projets BTP",
  "Coordination fluide avec promoteurs, architectes et entreprises générales",
];

export function Trust() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-24 md:py-32 lg:grid-cols-2">
        <Reveal>
          <figure className="relative">
            <img
              src={atelierImg}
              alt="Atelier de fabrication Infinite Aluminium : assemblage de menuiseries aluminium"
              loading="lazy"
              width={1200}
              height={912}
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="absolute bottom-0 left-0 bg-primary px-6 py-4">
              <span className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-primary-foreground">
                Capacité industrielle
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={150}>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-steel">
            <span className="h-px w-10 bg-steel" aria-hidden />
            Crédibilité
          </p>
          <h2 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
            Une organisation pensée pour les chantiers exigeants.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            L'adossement à TGCC nous donne ce que peu de menuisiers peuvent
            offrir : la profondeur d'un grand groupe de construction — moyens,
            processes, solidité financière — appliquée à la menuiserie.
          </p>
          <ul className="mt-8 space-y-4">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-primary">
                  <Check
                    className="h-3.5 w-3.5 text-primary-foreground"
                    strokeWidth={3}
                    aria-hidden
                  />
                </span>
                <p className="text-sm leading-relaxed text-foreground md:text-base">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
