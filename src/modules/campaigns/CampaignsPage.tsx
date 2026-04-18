import { DataTable } from '../../components/DataTable';
import { SectionHeader } from '../../components/SectionHeader';
import { StatusPill } from '../../components/StatusPill';
import { campaigns } from '../../data/mockData';

export const CampaignsPage = () => (
  <section>
    <SectionHeader title="Campaigns" subtitle="Coordinate campaigns with connected funnels, emails, social content, and tasks." />
    <DataTable
      rows={campaigns}
      columns={[
        { key: 'name', label: 'Campaign Name', render: (item) => item.name },
        { key: 'dates', label: 'Date Range', render: (item) => `${item.startDate} → ${item.endDate}` },
        { key: 'objective', label: 'Objective', render: (item) => item.objective },
        { key: 'emails', label: 'Related Emails', render: (item) => item.relatedEmails.join(', ') },
        { key: 'funnel', label: 'Related Funnel', render: (item) => item.relatedFunnel },
        { key: 'social', label: 'Related Social', render: (item) => item.relatedSocialContent.join(', ') },
        { key: 'tasks', label: 'Related Tasks', render: (item) => item.relatedTasks.join(', ') },
        { key: 'status', label: 'Status', render: (item) => <StatusPill status={item.status} /> },
      ]}
    />
  </section>
);
