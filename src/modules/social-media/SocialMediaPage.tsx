import { useMemo, useState } from 'react';
import { DataTable } from '../../components/DataTable';
import { SectionHeader } from '../../components/SectionHeader';
import { StatusPill } from '../../components/StatusPill';
import { socialPosts } from '../../data/mockData';

export const SocialMediaPage = () => {
  const [platformFilter, setPlatformFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredPosts = useMemo(
    () =>
      socialPosts.filter((post) =>
        (platformFilter === 'All' || post.platform === platformFilter) &&
        (statusFilter === 'All' || post.status === statusFilter),
      ),
    [platformFilter, statusFilter],
  );

  return (
    <section>
      <SectionHeader title="Social Media" subtitle="Plan and manage your content calendar across all major platforms." />
      <div className="card filters">
        <label>
          Platform
          <select value={platformFilter} onChange={(event) => setPlatformFilter(event.target.value)}>
            <option>All</option>
            <option>Instagram</option>
            <option>Facebook</option>
            <option>TikTok</option>
            <option>LinkedIn</option>
          </select>
        </label>
        <label>
          Status
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option>All</option>
            <option>idea</option>
            <option>draft</option>
            <option>approved</option>
            <option>scheduled</option>
            <option>published</option>
          </select>
        </label>
      </div>

      <DataTable
        rows={filteredPosts}
        columns={[
          { key: 'title', label: 'Content', render: (post) => post.title },
          { key: 'platform', label: 'Platform', render: (post) => post.platform },
          { key: 'date', label: 'Calendar Date', render: (post) => post.publishDate },
          { key: 'caption', label: 'Caption', render: (post) => post.caption },
          { key: 'cta', label: 'CTA', render: (post) => post.cta },
          { key: 'assets', label: 'Asset Links', render: (post) => <a href={post.assetLink}>View</a> },
          { key: 'status', label: 'Status', render: (post) => <StatusPill status={post.status} /> },
        ]}
      />
    </section>
  );
};
