export type ProjectType = 'research' | 'personal' | 'work';
export type ProjectDomain = 'ai' | 'swe' | 'others';
export type AiSubdomain = 'nlp' | 'cv' | 'ml' | 'other';
export type ProjectStatus = 'in_progress' | 'completed' | 'on_hold' | 'archived';
export type CompetitionLevel = 'campus' | 'national' | 'international';

export interface Project {
  id: string;
  name: string;
  startDate: string;
  endDate?: string;
  status: ProjectStatus;
  projectType: ProjectType;
  domain: ProjectDomain;
  aiSubdomain?: AiSubdomain;
  isCompetition: boolean;
  techStack: string[];
  role: string;
  teamSize: number;
  githubUrl?: string;
  demoUrl?: string;
  paperUrl?: string;
  outcomeMetric?: string;
  descriptionShort?: string;
  descriptionLong?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Competition {
  id: string;
  name: string;
  organizer: string;
  date: string;
  level: CompetitionLevel;
  domain: ProjectDomain | 'design' | 'business';
  result: string;
  award?: string;
  certificateUrl?: string;
  linkedProjectId?: string;
  descriptionShort?: string;
  createdAt: string;
  updatedAt: string;
}
