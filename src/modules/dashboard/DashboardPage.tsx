import { SectionHeader } from '../../components/SectionHeader';
import { StatCard } from '../../components/StatCard';
import { StatusPill } from '../../components/StatusPill';
import { campaigns, emailCampaigns, funnels, launches, projectTasks, recentLeads, socialPosts } from '../../data/mockData';

const dueSoonTasks = projectTasks.filter((task) => task.status !== 'completed').slice(0, 3);

export const DashboardPage = () => (
  <section>
    <SectionHeader title="Dashboard" subtitle="A unified view of marketing operations across campaigns, funnels, and execution tasks." />

    <div className="stats-grid">
      <StatCard label="Leads" value="1,284" helper="+12% vs last month" />
      <StatCard label="Conversion Rate" value="8.7%" helper="Across active funnels" />
      <StatCard label="Campaign Count" value={String(campaigns.length)} helper="Active + planned" />
      <StatCard label="Scheduled Content" value={String(socialPosts.filter((post) => post.status === 'scheduled').length)} helper="Ready to publish" />
    </div>

    <div className="dashboard-grid">
      <article className="card">
        <h3>Active Campaigns</h3>
        {campaigns.map((campaign) => (
          <div key={campaign.id} className="list-row">
            <div>
              <strong>{campaign.name}</strong>
              <p className="muted">{campaign.objective}</p>
            </div>
            <StatusPill status={campaign.status} />
          </div>
        ))}
      </article>

      <article className="card">
        <h3>Upcoming Launches</h3>
        {launches.map((launch) => (
          <div key={launch.id} className="list-row">
            <div>
              <strong>{launch.name}</strong>
              <p className="muted">{launch.startDate} → {launch.endDate}</p>
            </div>
            <StatusPill status={launch.status} />
          </div>
        ))}
      </article>

      <article className="card">
        <h3>Tasks Due Soon</h3>
        {dueSoonTasks.map((task) => (
          <div key={task.id} className="list-row">
            <div>
              <strong>{task.title}</strong>
              <p className="muted">{task.deadline} • {task.owner}</p>
            </div>
            <StatusPill status={task.status} />
          </div>
        ))}
      </article>

      <article className="card">
        <h3>Recent Leads</h3>
        {recentLeads.map((lead) => (
          <div key={lead.id} className="list-row compact">
            <span>{lead.name}</span>
            <span className="muted">{lead.source}</span>
          </div>
        ))}
      </article>

      <article className="card">
        <h3>Funnel Performance Overview</h3>
        {funnels.map((funnel) => (
          <div key={funnel.id} className="list-row">
            <div>
              <strong>{funnel.name}</strong>
              <p className="muted">Opt-in {funnel.optInRate} • Conversion {funnel.conversionRate}</p>
            </div>
          </div>
        ))}
      </article>

      <article className="card">
        <h3>Email Campaign Status</h3>
        {emailCampaigns.map((email) => (
          <div key={email.id} className="list-row">
            <div>
              <strong>{email.name}</strong>
              <p className="muted">{email.subjectLine}</p>
            </div>
            <StatusPill status={email.status} />
          </div>
        ))}
      </article>
    </div>
  </section>
);
