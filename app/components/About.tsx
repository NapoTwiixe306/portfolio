'use client';

import { SectionHeader } from "./SectionHeader";

export function About() {
  return (
    <section id="about" className="section-shell pb-20" aria-labelledby="about-heading">
      <div className="card relative overflow-hidden rounded-[30px] p-8 sm:p-10">
        <div className="grid-accent" />
        <SectionHeader
          label="À propos"
          title="Je croise stratégie produit, design et code."
          description="Je suis un développeur belge de 23 ans qui livre vite sans sacrifier le soin. Je suis à l'aise pour mener des pistes design, bâtir des systèmes et pousser le pixel en production."
          id="about-heading"
        />

        <div className="mt-8 grid gap-6 md:grid-cols-[1.2fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Je passe de la réflexion produit au polissage d&#39;interface et au code performant. Chaque build démarre par le parcours utilisateur, puis s&#39;appuie sur des composants modulaires, un mouvement maîtrisé et une qualité prête au lancement.
            </p>
            <p>
              Ma boîte à outils couvre TypeScript moderne, Next.js, Tailwind, design systems et collaboration en direct avec fondateurs et équipes créatives. Je vous propose des boucles rapides, une typo soignée et des visuels premium sans perdre en vitesse.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              { title: "Vitesse d'exécution", detail: "J'ai  livré un SaaS en 2 semaines : korli.fr." },
              {
                title: "Orienté produit",
                detail: "Mes boucles design + build sont centrées sur l'impact et la clarté.",
              },
              {
                title: "Hybrid design-dev",
                detail: "Je passe de Figma aux composants production et animations.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-[var(--stroke)] bg-[var(--card)] p-4"
              >
                <p className="text-sm font-semibold text-foreground">{item.title}</p>
                <p className="mt-1 text-sm text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
