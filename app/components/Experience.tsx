import { SectionHeader } from "./SectionHeader";

const highlights = [
  {
    title: "Korli — sprint SaaS",
    detail: "J'ai fait le design + build end-to-end, korli.fr livré en deux semaines avec finition.",
    metric: "2 semaines",
    accent: "Vitesse de livraison",
  },
  {
    title: "Blueportel — présence double",
    detail: "J'ai livré blueportel.fr et blueportel.com avec un système de marque cohérent.",
    metric: "2 domaines",
    accent: "Cohérence de marque",
  },
  {
    title: "Lancement créateur",
    detail: "J'ai construit une expérience prête au lancement pour un TikToker de 250K abonnés.",
    metric: "Audience 250K",
    accent: "UX créateur",
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="section-shell pb-20"
      aria-labelledby="experience-heading"
    >
      <div className="card overflow-hidden rounded-[30px] p-8 sm:p-10">
        <div className="grid-accent" />
        <SectionHeader
          label="Expérience"
          title="Des preuves que vitesse et soin peuvent coexister."
          description="Je construis avec des fondateurs et créateurs pour livrer vite, rester aligné et garder le récit visuel élevé."
          id="experience-heading"
        />

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[var(--stroke)] bg-[var(--card)] p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-[var(--accent)]/12 px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                  {item.accent}
                </span>
                <span className="text-xs uppercase tracking-[0.18em] text-muted">
                  {item.metric}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
