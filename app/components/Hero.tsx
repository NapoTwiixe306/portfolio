import Image from "next/image";
import Link from "next/link";
import { BackgroundPattern } from "./BackgroundPattern";

export function Hero() {
  return (
    <section
      id="hero"
      className="section-shell relative overflow-hidden pb-24 pt-10 sm:pt-14 lg:pt-16"
      aria-labelledby="hero-heading"
    >
      <BackgroundPattern />
      <div className="absolute inset-x-[-10%] top-[-10%] -z-10 h-[480px] rounded-full bg-[radial-gradient(circle_at_20%_30%,rgba(168,85,247,0.35),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(34,211,238,0.28),transparent_32%),radial-gradient(circle_at_50%_80%,rgba(255,255,255,0.06),transparent_35%)] blur-3xl" />
      <div className="absolute inset-0 -z-10 opacity-50">
        <div className="grid-accent" />
      </div>

      <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-3 rounded-full border border-[var(--stroke)] bg-[var(--card)] px-4 py-2 text-sm font-medium text-muted backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_0_6px_rgba(168,85,247,0.18)]" />
            Belgique · Développeur Web & Designer · 23 ans
          </div>

          <h1
            id="hero-heading"
            className="text-balance text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Je crée des expériences digitales qui livrent{" "}
            <span className="bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-[var(--accent)] bg-clip-text text-transparent">
              vite
            </span>{" "}
            et restent intentionnelles.
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            Je suis un profil produit qui marie rigueur d&#39;ingénierie et direction visuelle. Des sprints SaaS aux lancements créateurs, je passe de Figma à la prod avec clarté et vitesse.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="#projects"
              className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_45px_rgba(0,0,0,0.35)] transition hover:-translate-y-1 focus-visible:outline-none"
            >
              Voir les projets phares
              <span className="text-base transition duration-300 group-hover:translate-x-1">
                →
              </span>
              <span className="absolute inset-0 rounded-full bg-white/10 opacity-0 transition duration-300 group-hover:opacity-100" />
            </Link>
            <Link
              href="mailto:julien.milants@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--stroke)] px-4 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-1 hover:border-[var(--accent)] focus-visible:outline-none"
            >
              Réserver un appel
              <span aria-hidden className="text-muted">
                · Prêt pour la prod en quelques semaines
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { label: "SaaS livré", value: "korli.fr", detail: "en 2 semaines" },
              { label: "Identités", value: "blueportel.fr", detail: "et .com" },
              { label: "Créateurs", value: "250K", detail: "Audience TikTok" },
            ].map((item) => (
              <div
                key={item.label}
                className="card group flex items-start gap-3 rounded-2xl p-4"
              >
                <div className="mt-1 h-2 w-2 rounded-full bg-[var(--accent-2)] shadow-[0_0_0_6px_rgba(34,211,238,0.18)]" />
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted">
                    {item.label}
                  </p>
                  <p className="text-lg font-semibold text-foreground">{item.value}</p>
                  <p className="text-sm text-muted">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex w-full max-w-md flex-none justify-center lg:pt-6">
          <div className="card relative flex w-full flex-col gap-4 overflow-hidden rounded-[28px] p-6">
            <div className="grid-accent" />
            <span className="eyebrow w-fit">Style signature</span>
            <h3 className="text-2xl font-semibold text-foreground">
              Design + engineering dans un seul mouvement.
            </h3>
            <p className="text-base leading-relaxed text-muted">
              J&#39;applique une pensée systémique avec un réflexe de lancement. J&#39;aligne motion, typo et performance pour que chaque sortie paraisse intentionnelle.
            </p>
            <div className="flex items-center gap-3 rounded-2xl border border-[var(--stroke)] bg-[var(--card)] p-3">
              <Image
                src="/globe.svg"
                alt="Illustration globe"
                width={48}
                height={48}
                className="h-12 w-12 text-muted"
              />
              <div>
                <p className="text-sm font-semibold text-foreground">Belgique · Remote</p>
                <p className="text-sm text-muted">Construire pour le monde avec une exigence européenne</p>
              </div>
            </div>
            <div className="absolute -left-20 top-10 h-32 w-32 rounded-full bg-[var(--accent)]/30 blur-3xl" />
            <div className="absolute -right-20 bottom-0 h-28 w-28 rounded-full bg-[var(--accent-2)]/30 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
