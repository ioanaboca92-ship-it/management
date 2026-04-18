import { SectionHeader } from '../../components/SectionHeader';
import { StatusPill } from '../../components/StatusPill';
import { projectTasks } from '../../data/mockData';

const columns = [
  { key: 'planned', label: 'Planned' },
  { key: 'in-progress', label: 'In Progress' },
  { key: 'completed', label: 'Completed' },
] as const;

export const ProjectsPage = () => (
  <section>
    <SectionHeader title="Projects" subtitle="Track project priorities, ownership, deadlines, and task progress in a kanban view." />
    <div className="kanban-grid">
      {columns.map((column) => (
        <article key={column.key} className="card kanban-column">
          <h3>{column.label}</h3>
          {projectTasks
            .filter((task) => task.status === column.key)
            .map((task) => (
              <div key={task.id} className="kanban-task">
                <strong>{task.title}</strong>
                <p>{task.project}</p>
                <p className="muted">Owner: {task.owner}</p>
                <p className="muted">Priority: {task.priority} • Due: {task.deadline}</p>
                <StatusPill status={task.status} />
              </div>
            ))}
        </article>
      ))}
    </div>
  </section>
);
