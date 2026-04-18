export type Status = 'idea' | 'draft' | 'approved' | 'scheduled' | 'published' | 'active' | 'planned' | 'in-progress' | 'completed' | 'sent';

export interface SocialPost {
  id: string;
  title: string;
  platform: 'Instagram' | 'Facebook' | 'TikTok' | 'LinkedIn';
  status: 'idea' | 'draft' | 'approved' | 'scheduled' | 'published';
  publishDate: string;
  caption: string;
  cta: string;
  assetLink: string;
}

export interface ProjectTask {
  id: string;
  project: string;
  title: string;
  priority: 'Low' | 'Medium' | 'High';
  deadline: string;
  status: 'planned' | 'in-progress' | 'completed';
  owner: string;
}

export interface LeadMagnet {
  id: string;
  title: string;
  type: 'PDF' | 'quiz' | 'guide' | 'workbook' | 'video' | 'challenge';
  status: 'draft' | 'active' | 'paused';
  landingPage: string;
  funnel: string;
  optInRate: string;
}

export interface Funnel {
  id: string;
  name: string;
  type: string;
  stages: string[];
  leadMagnet: string;
  emailSequence: string;
  optInRate: string;
  conversionRate: string;
}

export interface EmailCampaign {
  id: string;
  name: string;
  status: 'draft' | 'scheduled' | 'sent';
  subjectLine: string;
  audience: string;
  related: string;
  openRate: string;
  clickRate: string;
}

export interface Initiative {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  objective: string;
  status: 'planned' | 'active' | 'completed';
  relatedEmails: string[];
  relatedFunnel: string;
  relatedSocialContent: string[];
  relatedTasks: string[];
}

export interface Lead {
  id: string;
  name: string;
  source: string;
  joinedAt: string;
}
