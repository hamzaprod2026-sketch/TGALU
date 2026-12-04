import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/hooks/use-reveal";

const inputClass =
  "w-full border border-input bg-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-steel focus:outline-none";

export function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="bg-background">
      <div className="mx-auto grid w-full max-w-7xl gap-16 px-6 py-24 md:py-32 lg:grid-cols-2">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-steel">
            <span className="h-px w-10 bg-steel" aria-hidden />
            Contact
          </p>
          <h2 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
            Parlons de votre projet.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Promoteur, architecte ou entreprise BTP : décrivez-nous votre
            opération. Un ingénieur vous recontacte avec une première analyse
            technique et commerciale.
          </p>

          <div className="mt-10 space-y-5">
            <a
              href="tel:+212522000000"
              className="flex items-center gap-4 text-foreground transition-colors hover:text-steel"
            >
              <span className="flex h-10 w-10 items-center justify-center border border-line">
                <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">
                +212 5 22 00 00 00
              </span>
            </a>
            <a
              href="mailto:contact@infinite-aluminium.ma"
              className="flex items-center gap-4 text-foreground transition-colors hover:text-steel"
            >
              <span className="flex h-10 w-10 items-center justify-center border border-line">
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">
                contact@infinite-aluminium.ma
              </span>
            </a>
            <div className="flex items-center gap-4 text-muted-foreground">
              <span className="flex h-10 w-10 items-center justify-center border border-line">
                <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="text-sm md:text-base">
                Casablanca, Maroc — interventions sur tout le territoire
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          {sent ? (
            <div className="flex h-full flex-col items-start justify-center border border-line bg-card p-10">
              <p className="font-display text-2xl font-bold tracking-tight text-foreground">
                Votre demande a bien été transmise.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                Merci de votre confiance. Un ingénieur Infinite Aluminium vous
                recontacte dans les meilleurs délais pour échanger sur votre
                projet.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid gap-5 border border-line bg-card p-8 md:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="nom"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    Nom complet *
                  </label>
                  <input id="nom" name="nom" required className={inputClass} placeholder="Votre nom" />
                </div>
                <div>
                  <label
                    htmlFor="societe"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    Société
                  </label>
                  <input id="societe" name="societe" className={inputClass} placeholder="Votre société" />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className={inputClass}
                    placeholder="vous@societe.ma"
                  />
                </div>
                <div>
                  <label
                    htmlFor="telephone"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    Téléphone
                  </label>
                  <input
                    id="telephone"
                    name="telephone"
                    type="tel"
                    className={inputClass}
                    placeholder="+212 ..."
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="type"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                >
                  Type de projet
                </label>
                <select id="type" name="type" className={inputClass} defaultValue="">
                  <option value="" disabled>
                    Sélectionnez…
                  </option>
                  <option>Résidentiel — promoteur</option>
                  <option>Tertiaire / professionnel</option>
                  <option>Grand chantier / industriel</option>
                  <option>Projet individuel premium</option>
                  <option>Autre</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                >
                  Votre projet *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className={inputClass}
                  placeholder="Localisation, surface de menuiserie, calendrier prévisionnel, plans disponibles…"
                />
              </div>

              <button
                type="submit"
                className="mt-2 bg-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-primary-foreground transition-opacity hover:opacity-85"
              >
                Demander un devis
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
