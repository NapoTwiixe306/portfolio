'use client';

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { href: "#about", label: "Infos" },
  { href: "#skills", label: "Compétences" },
  { href: "#projects", label: "Projets" },
  { href: "#experience", label: "Expérience" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 mb-10 flex w-full items-center justify-center">
      <div className="section-shell">
        <div className="mt-6 rounded-2xl border border-[var(--stroke)] bg-[var(--card)] px-3 py-2 shadow-[0_14px_60px_rgba(15,23,42,0.5)] backdrop-blur-xl transition duration-500">
          <div className="flex items-center gap-3">
            <Link href="#hero" className="flex flex-1 items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_0%_0%,rgba(255,255,255,0.18),transparent_55%),radial-gradient(circle_at_100%_0%,rgba(148,163,184,0.5),transparent_55%),linear-gradient(135deg,var(--accent),var(--accent-2))] text-sm font-semibold text-white shadow-lg shadow-[var(--glow)]/60">
                J
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-foreground">Julien</p>
                <p className="text-xs text-muted">Développeur Web </p>
              </div>
            </Link>

            <nav className="hidden flex-1 items-center justify-center gap-6 md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative text-sm font-medium text-muted transition hover:text-foreground focus-visible:text-foreground"
                >
                  {item.label}
                  <span className="absolute left-0 top-full mt-1 block h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-transparent transition duration-300 group-hover:scale-x-100 hover:scale-x-100" />
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              <Link
                href="mailto:julien.milants@gmail.com"
                className="relative inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/60 bg-[radial-gradient(circle_at_0%_0%,rgba(255,255,255,0.25),transparent_55%),linear-gradient(135deg,var(--accent),var(--accent-2))] px-5 py-2 text-sm font-semibold text-white shadow-[0_12px_40px_rgba(15,23,42,0.55)] transition hover:-translate-y-0.5"
              >
                <span>Discutons</span>
              </Link>
              
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <Link
                href="mailto:julien.milants@gmail.com"
                className="rounded-full border border-[var(--accent)]/50 bg-[var(--card)] px-4 py-1.5 text-xs font-semibold text-foreground"
              >
                Discutons
              </Link>
             
              <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-label="Toggle navigation"
                aria-expanded={open}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--stroke)] bg-[var(--card)] text-xs font-semibold text-muted"
              >
                {open ? "–" : "≡"}
              </button>
            </div>
          </div>

          {open && (
            <nav className="mt-3 grid gap-1 border-t border-[var(--stroke)] pt-3 text-sm md:hidden">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-muted transition hover:bg-black/5 hover:text-foreground"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-muted">↳</span>
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
