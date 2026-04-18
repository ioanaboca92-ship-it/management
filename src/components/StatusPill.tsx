interface StatusPillProps {
  status: string;
}

export const StatusPill = ({ status }: StatusPillProps) => (
  <span className={`status-pill status-${status.toLowerCase().replace(/\s+/g, '-')}`}>{status}</span>
);
