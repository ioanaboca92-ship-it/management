import { DataTable } from '../../components/DataTable';
import { SectionHeader } from '../../components/SectionHeader';
import { StatusPill } from '../../components/StatusPill';
import { leadMagnets } from '../../data/mockData';

export const LeadMagnetsPage = () => (
  <section>
    <SectionHeader title="Lead Magnets" subtitle="Organize lead magnet production, publishing status, and related assets." />
    <DataTable
      rows={leadMagnets}
      columns={[
        { key: 'title', label: 'Title', render: (item) => item.title },
        { key: 'type', label: 'Type', render: (item) => item.type },
        { key: 'landing', label: 'Landing Page', render: (item) => item.landingPage },
        { key: 'funnel', label: 'Related Funnel', render: (item) => item.funnel },
        { key: 'performance', label: 'Opt-in Performance', render: (item) => item.optInRate },
        { key: 'status', label: 'Status', render: (item) => <StatusPill status={item.status} /> },
      ]}
    />
  </section>
);
