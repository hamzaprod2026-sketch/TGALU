import doorsImg from "@/assets/proj-doors.jpg";
import detailImg from "@/assets/proj-detail.jpg";
import facadeImg from "@/assets/proj-facade.jpg";
import residentialImg from "@/assets/proj-residential.jpg";
import steelImg from "@/assets/proj-steel.jpg";
import verandaImg from "@/assets/proj-veranda.jpg";
import { Reveal } from "@/hooks/use-reveal";

const projects = [
  {
    image: facadeImg,
    title: "Murs rideaux & façades vitrées",
    scope: "Tertiaire — grands ensembles",
    wide: true,
  },
  {
    image: residentialImg,
    title: "Fenêtres & garde-corps",
    scope: "Résidentiel premium",
    wide: false,
  },
  {
    image: steelImg,
    title: "Structures & charpentes acier",
    scope: "Industriel & logistique",
    wide: false,
  },
  {
    image: verandaImg,
    title: "Vérandas & pergolas",
    scope: "Résidentiel premium",
    wide: false,
  },
  {
    image: doorsImg,
    title: "Portes & accès",
    scope: "Résidentiel & tertiaire",
    wide: false,
  },
  {
    image: detailImg,
    title: "Finitions & détails",
    scope: "Thermolaquage · anodisation",
    wide: false,
  },
];

export function Projects() {
  return (
    <section id="realisations" className="bg-background">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-steel">
                <span className="h-px w-10 bg-steel" aria-hidden />
                Réalisations
              </p>
              <h2 className="mt-6 max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
                Des projets qui parlent d'eux-mêmes.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:text-base">
              Résidentiel, tertiaire, industriel : chaque réalisation est une
              réponse technique sur mesure, du relevé d'architecture jusqu'à
              la dernière finition.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal
              key={project.title}
              delay={(index % 3) * 100}
              className={project.wide ? "md:col-span-2" : undefined}
            >
              <figure className="group relative h-full overflow-hidden bg-card">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  width={1200}
                  height={912}
                  className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent p-6 pt-20">
                  <p className="font-display text-lg font-bold text-foreground">
                    {project.title}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-steel">
                    {project.scope}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
