import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/hooks/use-reveal";

const faqs = [
  {
    question: "Quels types de projets réalisez-vous ?",
    answer:
      "Nous intervenons sur l'ensemble des segments : programmes résidentiels, bâtiments tertiaires et professionnels, structures industrielles et grands chantiers. Les projets de particuliers premium (villas, vérandas) sont également accompagnés avec le même niveau d'exigence.",
  },
  {
    question: "Intervenez-vous partout au Maroc ?",
    answer:
      "Oui. Notre organisation industrielle nous permet d'étudier, fabriquer et installer sur l'ensemble du territoire marocain, y compris sur des chantiers simultanés dans plusieurs régions.",
  },
  {
    question: "Quels sont les délais d'étude et de livraison ?",
    answer:
      "Un premier chiffrage est généralement établi à partir des plans architecte sous quelques jours. Les délais d'exécution dépendent du volume et de la complexité : chaque projet fait l'objet d'un planning contractuel, avec des jalons de suivi partagés.",
  },
  {
    question: "Peut-on personnaliser formes, couleurs et performances ?",
    answer:
      "Tout est étudié sur mesure : dimensions et formes spécifiques, teintes par thermolaquage ou anodisation, types de vitrages (thermique, acoustique, sécurité, contrôle solaire) et niveaux de performance énergétique.",
  },
  {
    question: "Travaillez-vous avec les architectes et en appels d'offres ?",
    answer:
      "Oui. Nous collaborons régulièrement avec la maîtrise d'œuvre dès la phase d'esquisse et répondons aux consultations des promoteurs et entreprises générales, avec notes techniques et variantes à l'appui.",
  },
  {
    question: "Comment obtenir un devis ?",
    answer:
      "Adressez-nous votre demande via le formulaire ci-dessous, en joignant si possible vos plans ou descriptifs. Un ingénieur vous recontacte pour affiner le besoin et vous transmettre une proposition chiffrée.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-paper text-paper-foreground">
      <div className="mx-auto grid w-full max-w-7xl gap-16 px-6 py-24 md:py-32 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-paper-muted-foreground">
            <span className="h-px w-10 bg-paper-muted-foreground" aria-hidden />
            FAQ
          </p>
          <h2 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Les questions que l'on nous pose.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-paper-muted-foreground">
            Une question qui n'apparaît pas ici ? Posez-la directement via le
            formulaire de contact : un ingénieur vous répond.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="divide-y divide-foreground/10 border-y border-foreground/10">
            {faqs.map((faq, index) => {
              const isOpen = open === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display text-base font-bold tracking-tight md:text-lg">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-paper-muted-foreground transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden
                    />
                  </button>
                  {isOpen && (
                    <p className="max-w-2xl pb-6 text-sm leading-relaxed text-paper-muted-foreground md:text-base">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
