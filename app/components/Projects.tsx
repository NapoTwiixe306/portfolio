import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "./SectionHeader";

type Project = {
  title: string;
  description: string;
  link: string;
  stack: string[];
  year: string;
  impact: string;
  isOnline?: boolean;
};

const projects: Project[] = [
  {
    title: "korli.fr",
    description: "J'ai  imaginé, designé et livré ce SaaS en deux semaines avec une finition de lancement.",
    link: "https://korli.fr",
    stack: ["Next.js", "TypeScript", "Design system", "Analytics"],
    year: "2025",
    impact: "GTM rapide, onboarding clair, UI performante.",
  },
  {
    title: "blueportel.fr / .com",
    description:
      "J'ai  créé une présence double marché pour Blueportel avec un langage visuel cohérent et un build responsive.",
    link: "https://blueportel.fr",
    stack: ["Refonte UX", "Grille responsive", "Animations", "SEO"],
    year: "2025",
    impact: "Marque unifiée sur deux domaines, motion nette et lisible.",
  },
  {
    title: "Lancement créateur (250K TikTok)",
    description:
      "J'ai  construit une expérience créateur qui traduit la personnalité en web performant, prête pour merch et drops.",
    link: "https://tiktok.com",
    stack: ["UX narrative", "Funnels landing", "Performance", "CMS-ready"],
    year: "2026",
    impact: "Landing à forte rétention pensée pour la croissance audience.",
    isOnline: false,
  },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="section-shell pb-20"
      aria-labelledby="projects-heading"
    >
      <div className="flex flex-col gap-8">
        <SectionHeader
          label="Projets"
          title="Études de cas livrées vite et avec intention."
          description="Des sprints SaaS aux lancements de marque, je pense chaque projet pour sortir rapidement tout en gardant la direction visuelle et la cohérence UX."
          id="projects-heading"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="card group flex h-full flex-col justify-between rounded-[26px] p-6"
            >
              <div className="grid-accent" />
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span className="tag text-xs uppercase tracking-[0.18em]">
                      {project.year}
                    </span>
                    <span className="rounded-full bg-[var(--accent)]/10 px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                      {project.impact}
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground">{project.title}</h3>
                  <p className="text-base text-muted">{project.description}</p>
                </div>
                <div className="h-14 w-14 flex-none overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--accent)]/35 via-[var(--accent-2)]/25 to-[var(--accent)]/25 p-2">
                  <Image
                    src="/window.svg"
                    alt={`${project.title} visual`}
                    width={56}
                    height={56}
                    className="h-full w-full object-contain opacity-80"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--stroke)] bg-[var(--card)] px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                {project.isOnline !== false && (
                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground underline decoration-[var(--accent)] decoration-2 underline-offset-4 transition hover:translate-x-1"
                  >
                    Voir en ligne
                    <span aria-hidden>↗</span>
                  </Link>
                )}
                <span className={`text-xs uppercase tracking-[0.18em] text-muted ${project.isOnline === false ? 'ml-auto' : ''}`}>
                  Produit + Frontend + Motion
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
