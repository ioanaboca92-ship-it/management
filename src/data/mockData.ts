import { EmailCampaign, Funnel, Initiative, Lead, LeadMagnet, ProjectTask, SocialPost } from '../types/models';

export const socialPosts: SocialPost[] = [
  { id: 'sp-1', title: 'Spring Promo Reel', platform: 'Instagram', status: 'scheduled', publishDate: '2026-04-21', caption: 'Big spring savings are here!', cta: 'Shop the offer', assetLink: 'https://assets.example.com/reel-1' },
  { id: 'sp-2', title: 'Client Win Story', platform: 'LinkedIn', status: 'approved', publishDate: '2026-04-20', caption: 'How we helped a client grow 32%', cta: 'Read the case study', assetLink: 'https://assets.example.com/case-study' },
  { id: 'sp-3', title: 'Quick Marketing Tip', platform: 'TikTok', status: 'draft', publishDate: '2026-04-23', caption: 'One funnel tweak for more leads', cta: 'Follow for more tips', assetLink: 'https://assets.example.com/tiktok-tip' },
];

export const projectTasks: ProjectTask[] = [
  { id: 't-1', project: 'Q2 Growth Sprint', title: 'Finalize webinar landing page', priority: 'High', deadline: '2026-04-20', status: 'in-progress', owner: 'Ava' },
  { id: 't-2', project: 'Email Nurture Revamp', title: 'Draft sequence emails 1-3', priority: 'Medium', deadline: '2026-04-22', status: 'planned', owner: 'Noah' },
  { id: 't-3', project: 'Brand Content Engine', title: 'Approve May content calendar', priority: 'High', deadline: '2026-04-19', status: 'planned', owner: 'Mia' },
  { id: 't-4', project: 'Lead Magnet Upgrade', title: 'Record workbook walkthrough', priority: 'Low', deadline: '2026-04-25', status: 'completed', owner: 'Liam' },
];

export const leadMagnets: LeadMagnet[] = [
  { id: 'lm-1', title: '30-Day Content Planner', type: 'PDF', status: 'active', landingPage: '/lp/content-planner', funnel: 'Creator Growth Funnel', optInRate: '41%' },
  { id: 'lm-2', title: 'Audience Fit Quiz', type: 'quiz', status: 'draft', landingPage: '/lp/audience-quiz', funnel: 'Audience Quiz Funnel', optInRate: '—' },
  { id: 'lm-3', title: 'Launch Week Workbook', type: 'workbook', status: 'active', landingPage: '/lp/launch-workbook', funnel: 'Launch Accelerator Funnel', optInRate: '37%' },
];

export const funnels: Funnel[] = [
  { id: 'f-1', name: 'Creator Growth Funnel', type: 'Lead Capture + Nurture', stages: ['Opt-in Page', 'Thank You Page', 'Nurture Emails', 'Consult Call'], leadMagnet: '30-Day Content Planner', emailSequence: 'Creator Warmup Sequence', optInRate: '41%', conversionRate: '9.5%' },
  { id: 'f-2', name: 'Launch Accelerator Funnel', type: 'Webinar Funnel', stages: ['Registration Page', 'Reminder Emails', 'Live Webinar', 'Offer Page'], leadMagnet: 'Launch Week Workbook', emailSequence: 'Launch Reminder Sequence', optInRate: '33%', conversionRate: '11.2%' },
];

export const emailCampaigns: EmailCampaign[] = [
  { id: 'e-1', name: 'April Promo Blast', status: 'scheduled', subjectLine: 'Your spring growth plan starts now', audience: 'Warm Leads', related: 'Spring Campaign', openRate: '—', clickRate: '—' },
  { id: 'e-2', name: 'Creator Warmup Sequence', status: 'draft', subjectLine: 'Welcome to your 30-day content reset', audience: 'New Opt-ins', related: 'Creator Growth Funnel', openRate: '—', clickRate: '—' },
  { id: 'e-3', name: 'Post-Webinar Follow-up', status: 'sent', subjectLine: 'Replay + next steps inside', audience: 'Webinar Attendees', related: 'April Mini Launch', openRate: '49%', clickRate: '13%' },
];

export const launches: Initiative[] = [
  { id: 'l-1', name: 'April Mini Launch', startDate: '2026-04-24', endDate: '2026-04-30', objective: 'Sell beta offer to warm audience', status: 'active', relatedEmails: ['Post-Webinar Follow-up'], relatedFunnel: 'Launch Accelerator Funnel', relatedSocialContent: ['Spring Promo Reel'], relatedTasks: ['Finalize webinar landing page'] },
  { id: 'l-2', name: 'May Challenge Launch', startDate: '2026-05-10', endDate: '2026-05-17', objective: 'Acquire new leads through 5-day challenge', status: 'planned', relatedEmails: ['Challenge Kickoff Sequence'], relatedFunnel: 'Challenge Funnel', relatedSocialContent: ['Quick Marketing Tip'], relatedTasks: ['Approve May content calendar'] },
];

export const campaigns: Initiative[] = [
  { id: 'c-1', name: 'Spring Campaign', startDate: '2026-04-18', endDate: '2026-05-05', objective: 'Increase monthly leads by 20%', status: 'active', relatedEmails: ['April Promo Blast'], relatedFunnel: 'Creator Growth Funnel', relatedSocialContent: ['Client Win Story', 'Spring Promo Reel'], relatedTasks: ['Draft sequence emails 1-3'] },
  { id: 'c-2', name: 'Brand Awareness Push', startDate: '2026-05-01', endDate: '2026-05-31', objective: 'Grow social reach and engagement', status: 'planned', relatedEmails: ['Monthly Newsletter'], relatedFunnel: 'Audience Quiz Funnel', relatedSocialContent: ['Quick Marketing Tip'], relatedTasks: ['Approve May content calendar'] },
];

export const recentLeads: Lead[] = [
  { id: 'lead-1', name: 'Jordan Bell', source: '30-Day Content Planner', joinedAt: '2026-04-17' },
  { id: 'lead-2', name: 'Taylor Kim', source: 'Webinar Registration', joinedAt: '2026-04-17' },
  { id: 'lead-3', name: 'Riley Green', source: 'Audience Fit Quiz', joinedAt: '2026-04-16' },
  { id: 'lead-4', name: 'Casey Morgan', source: 'Instagram DM CTA', joinedAt: '2026-04-15' },
];
