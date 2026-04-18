import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './layout/AppLayout';
import { CampaignsPage } from './modules/campaigns/CampaignsPage';
import { DashboardPage } from './modules/dashboard/DashboardPage';
import { EmailsPage } from './modules/emails/EmailsPage';
import { FunnelsPage } from './modules/funnels/FunnelsPage';
import { LaunchesPage } from './modules/launches/LaunchesPage';
import { LeadMagnetsPage } from './modules/lead-magnets/LeadMagnetsPage';
import { ProjectsPage } from './modules/projects/ProjectsPage';
import { SocialMediaPage } from './modules/social-media/SocialMediaPage';

export const App = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/social-media" element={<SocialMediaPage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/lead-magnets" element={<LeadMagnetsPage />} />
      <Route path="/funnels" element={<FunnelsPage />} />
      <Route path="/emails" element={<EmailsPage />} />
      <Route path="/launches" element={<LaunchesPage />} />
      <Route path="/campaigns" element={<CampaignsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
);
