# Marketing OS

Marketing OS is a modular React + TypeScript web app for small business owners to centralize planning and execution across social media, projects, funnels, lead generation, email marketing, launches, and campaigns.

## Proposed Architecture

- **Framework**: React + TypeScript + Vite.
- **Routing**: `react-router-dom` with dedicated route/page per core module.
- **UI System**: Reusable UI primitives (`StatCard`, `DataTable`, `StatusPill`, `SectionHeader`) for consistent cards, tables, and status display.
- **Layout**: Persistent sidebar navigation and shared `AppLayout` shell.
- **Data layer (mock-first)**: Centralized mock data in `src/data/mockData.ts`, typed via `src/types/models.ts`.
- **Module-based structure**: Each business domain has its own page component under `src/modules/*`.

## Routes / Pages

- `/` Dashboard
- `/social-media`
- `/projects`
- `/lead-magnets`
- `/funnels`
- `/emails`
- `/launches`
- `/campaigns`

## Folder Structure

```text
src/
  components/
    DataTable.tsx
    SectionHeader.tsx
    StatCard.tsx
    StatusPill.tsx
  data/
    mockData.ts
  layout/
    AppLayout.tsx
  modules/
    campaigns/CampaignsPage.tsx
    dashboard/DashboardPage.tsx
    emails/EmailsPage.tsx
    funnels/FunnelsPage.tsx
    launches/LaunchesPage.tsx
    lead-magnets/LeadMagnetsPage.tsx
    projects/ProjectsPage.tsx
    social-media/SocialMediaPage.tsx
  types/
    models.ts
  App.tsx
  main.tsx
  styles.css
```

## Current Scope Implemented

- Main dashboard with performance cards and operation summaries.
- Social media content calendar table with platform and status filters.
- Project management kanban board with priorities, deadlines, status, and owners.
- Lead magnet tracking with type, status, landing page, funnel link, and opt-in placeholder.
- Funnel management view with stages, lead magnet, sequence, and performance placeholders.
- Email campaign and sequence management with statuses and performance placeholders.
- Launches and campaigns tables with full cross-module relations.
- Responsive UI and modern, minimal styling.
