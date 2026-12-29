type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
};

export function SectionHeading({ eyebrow, title, description, light = false }: SectionHeadingProps) {
  return (
    <div className="max-w-[760px]">
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      <h2 className={`font-display text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.06em] ${light ? "text-foreground" : "text-foreground"}`}>{title}</h2>
      {description && <p className="mt-5 max-w-[620px] text-sm leading-7 text-muted sm:text-base sm:leading-8">{description}</p>}
    </div>
  );
}
