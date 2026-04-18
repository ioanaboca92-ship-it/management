interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export const SectionHeader = ({ title, subtitle }: SectionHeaderProps) => (
  <div className="section-header">
    <h1>{title}</h1>
    {subtitle ? <p>{subtitle}</p> : null}
  </div>
);
