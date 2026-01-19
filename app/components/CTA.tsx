import Link from "next/link";

export function CTA() {
  return (
    <section id="contact" className="section-shell pb-16">
      <div className="card relative overflow-hidden rounded-[30px] p-8 sm:p-10">
        <div className="grid-accent" />
        <div className="absolute -left-20 top-0 h-44 w-44 rounded-full bg-[var(--accent)]/25 blur-3xl" />
        <div className="absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-[var(--accent-2)]/25 blur-3xl" />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-3">
            <p className="eyebrow w-fit">Call to action</p>
            <h2 className="text-3xl font-semibold text-foreground">
              Lançons votre prochain projet ensemble.
            </h2>
            <p className="max-w-2xl text-lg text-muted">
              Des builds rapides, orientés produit et sensibles au design. Envoyez un brief et je réponds avec un plan condensé pour passer en ligne.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <Link
              href="mailto:julien.milants@gmail.com"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_45px_rgba(0,0,0,0.35)] transition hover:-translate-y-1 focus-visible:outline-none"
            >
              Démarrer un projet
              <span className="text-base transition duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <p className="text-sm text-muted">Basé en Belgique · Disponible en remote</p>
          </div>
        </div>
      </div>
    </section>
  );
}
