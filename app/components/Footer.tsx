import Link from "next/link";

const socials = [
  { label: "Email", href: "mailto:julien.milants@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
];

export function Footer() {
  return (
    <footer className="section-shell pb-10">
      <div className="flex flex-col gap-4 border-t border-[var(--stroke)] pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col">
          <span className="font-semibold text-foreground">Julien</span>
          <span>Belgique · Développeur Web & Designer</span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {socials.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              className="transition hover:text-foreground"
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noreferrer" : undefined}
            >
              {social.label}
            </Link>
          ))}
        </div>
        <p>© {new Date().getFullYear()} · Conçu en Belgique</p>
      </div>
    </footer>
  );
}
