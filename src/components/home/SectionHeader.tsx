type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-5">
      {eyebrow ? (
        <p className="text-sm font-semibold text-primary">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-3xl font-semibold text-primary">{title}</h2>
      {description ? <p className="mt-2 text-sm text-dark/70">{description}</p> : null}
    </div>
  );
}
