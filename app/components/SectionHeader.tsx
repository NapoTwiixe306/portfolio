type SectionHeaderProps = {
  label: string;
  title: string;
  description?: string;
  id?: string;
};

export function SectionHeader({ label, title, description, id }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-gradient-to-r from-[var(--accent)]/80 via-[var(--accent-2)]/80 to-transparent" />
        <span className="eyebrow">{label}</span>
      </div>
      <h2
        id={id}
        className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-lg leading-relaxed text-muted">{description}</p>
      ) : null}
    </div>
  );
}
