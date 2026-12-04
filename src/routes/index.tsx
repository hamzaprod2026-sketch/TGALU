import { createFileRoute } from "@tanstack/react-router";
import { Benefits } from "@/components/landing/benefits";
import { Contact } from "@/components/landing/contact";
import { Credibility } from "@/components/landing/credibility";
import { Faq } from "@/components/landing/faq";
import { SiteFooter } from "@/components/landing/footer";
import { SiteHeader } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Process } from "@/components/landing/process";
import { Projects } from "@/components/landing/projects";
import { Services } from "@/components/landing/services";
import { Trust } from "@/components/landing/trust";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Infinite Aluminium — Menuiserie aluminium, acier & PVC au Maroc",
      },
      {
        name: "description",
        content:
          "Filiale de TGCC. Façades vitrées, murs rideaux, fenêtres, portes, vérandas et structures acier sur mesure pour les promoteurs, architectes et entreprises BTP au Maroc.",
      },
      {
        property: "og:title",
        content:
          "Infinite Aluminium — Menuiserie aluminium, acier & PVC au Maroc",
      },
      {
        property: "og:description",
        content:
          "Filiale de TGCC. Menuiserie sur mesure et capacité industrielle pour les grands projets : façades vitrées, murs rideaux, aluminium, acier, PVC.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <Credibility />
        <Projects />
        <Services />
        <Benefits />
        <Process />
        <Trust />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
