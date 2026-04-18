import { NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { path: '/', label: 'Dashboard' },
  { path: '/social-media', label: 'Social Media' },
  { path: '/projects', label: 'Projects' },
  { path: '/lead-magnets', label: 'Lead Magnets' },
  { path: '/funnels', label: 'Funnels' },
  { path: '/emails', label: 'Emails' },
  { path: '/launches', label: 'Launches' },
  { path: '/campaigns', label: 'Campaigns' },
];

export const AppLayout = () => (
  <div className="app-shell">
    <aside className="sidebar">
      <div>
        <p className="brand-kicker">Marketing Workspace</p>
        <h2>Marketing OS</h2>
      </div>
      <nav>
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} end={item.path === '/'} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
    <main className="content">
      <Outlet />
    </main>
  </div>
);
