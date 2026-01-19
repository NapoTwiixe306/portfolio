'use client';

import { SectionHeader } from "./SectionHeader";

const stacks = [
  {
    title: "Noyau Engineering",
    items: ["TypeScript", "Next.js (App Router)", "React 19", "APIs edge-ready", "Prisma & REST"],
  },
  {
    title: "Design & Frontend",
    items: ["TailwindCSS", "Design systems", "Framer Motion", "Typo responsive", "Accessibilité"],
  },
  {
    title: "Produit & Delivery",
    items: ["Prototypage rapide", "Librairies de composants", "SEO & performance", "Analytics-ready", "Collab fondateur"],
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="section-shell pb-20"
      aria-labelledby="skills-heading"
    >
      <div className="flex flex-col gap-8">
        <SectionHeader
          label="Compétences / Stack"
          title="J&#39;applique une ingénierie front avec instinct de designer."
          description="Je calibre systèmes, motion et performance pour des expériences premium. Le tout mobile-first, responsive et prêt pour la prod."
          id="skills-heading"
        />

        <div className="grid gap-4 md:grid-cols-3">
          {stacks.map((stack) => (
            <div key={stack.title} className="card flex flex-col gap-4 rounded-2xl p-5">
              <p className="text-base font-semibold text-foreground">{stack.title}</p>
              <div className="flex flex-wrap gap-2">
                {stack.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
