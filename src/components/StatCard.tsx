interface StatCardProps {
  label: string;
  value: string;
  helper?: string;
}

export const StatCard = ({ label, value, helper }: StatCardProps) => (
  <article className="card stat-card">
    <p className="muted">{label}</p>
    <h3>{value}</h3>
    {helper ? <p className="helper">{helper}</p> : null}
  </article>
);
