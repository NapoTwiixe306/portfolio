'use client';

import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const isDark = resolvedTheme === "dark";
  const nextTheme = isDark ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={isDark ? "Activer le mode clair" : "Activer le mode sombre"}
      aria-pressed={isDark}
      className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--stroke)] bg-[var(--card)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/60 hover:shadow-[0_10px_30px_rgba(0,0,0,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
    >
      <span className="sr-only">
        {isDark ? "Activer le mode clair" : "Activer le mode sombre"}
      </span>
      <div className="relative h-5 w-5">
        {/* Sun icon */}
        <svg
          viewBox="0 0 24 24"
          className={`absolute inset-0 h-5 w-5 text-foreground transition-all duration-500 ${
            isDark
              ? "rotate-90 scale-0 opacity-0"
              : "rotate-0 scale-100 opacity-100"
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3v2.5m0 13V21m9-9h-2.5M5.5 12H3m15.1 6.6-1.8-1.8M6.7 6.7 4.9 4.9m0 14.2 1.8-1.8m12-12-1.8 1.8M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>
        {/* Moon icon */}
        <svg
          viewBox="0 0 24 24"
          className={`absolute inset-0 h-5 w-5 text-foreground transition-all duration-500 ${
            isDark
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-0 opacity-0"
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
        </svg>
      </div>
    </button>
  );
}
