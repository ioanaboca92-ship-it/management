import { DataTable } from '../../components/DataTable';
import { SectionHeader } from '../../components/SectionHeader';
import { StatusPill } from '../../components/StatusPill';
import { emailCampaigns } from '../../data/mockData';

export const EmailsPage = () => (
  <section>
    <SectionHeader title="Emails" subtitle="Manage campaigns and sequences across draft, scheduled, and sent states." />
    <DataTable
      rows={emailCampaigns}
      columns={[
        { key: 'name', label: 'Campaign / Sequence', render: (item) => item.name },
        { key: 'subject', label: 'Subject Line', render: (item) => item.subjectLine },
        { key: 'audience', label: 'Audience / Tag', render: (item) => item.audience },
        { key: 'related', label: 'Related Funnel / Launch', render: (item) => item.related },
        { key: 'openRate', label: 'Open Rate', render: (item) => item.openRate },
        { key: 'clickRate', label: 'Click Rate', render: (item) => item.clickRate },
        { key: 'status', label: 'Status', render: (item) => <StatusPill status={item.status} /> },
      ]}
    />
  </section>
);
