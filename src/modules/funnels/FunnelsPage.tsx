import { SectionHeader } from '../../components/SectionHeader';
import { funnels } from '../../data/mockData';

export const FunnelsPage = () => (
  <section>
    <SectionHeader title="Funnels" subtitle="Map funnel stages and connect each funnel to lead magnets and email sequences." />
    <div className="stack-grid">
      {funnels.map((funnel) => (
        <article key={funnel.id} className="card">
          <h3>{funnel.name}</h3>
          <p className="muted">Type: {funnel.type}</p>
          <p><strong>Lead Magnet:</strong> {funnel.leadMagnet}</p>
          <p><strong>Email Sequence:</strong> {funnel.emailSequence}</p>
          <p><strong>Stages:</strong> {funnel.stages.join(' → ')}</p>
          <p><strong>Opt-in Rate:</strong> {funnel.optInRate} (placeholder)</p>
          <p><strong>Conversion Rate:</strong> {funnel.conversionRate} (placeholder)</p>
        </article>
      ))}
    </div>
  </section>
);
