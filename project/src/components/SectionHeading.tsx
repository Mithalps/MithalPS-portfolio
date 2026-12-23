type SectionHeadingProps = {
  number: string;
  label: string;
  title: string;
  intro?: string;
};

export function SectionHeading({ number, label, title, intro }: SectionHeadingProps) {
  return (
    <div className="section-heading" data-reveal>
      <p className="section-kicker"><span>{number}</span> / {label}</p>
      <div className="section-heading__row">
        <h2>{title}</h2>
        {intro ? <p>{intro}</p> : null}
      </div>
    </div>
  );
}
