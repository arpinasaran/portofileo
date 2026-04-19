export type ProjectLabel = 'nlp' | 'cv' | 'ml' | 'ir' | 'swe';
export type ProjectType = 'research' | 'personal' | 'work' | 'school';
export type ProjectStatus = 'in_progress' | 'completed' | 'on_hold' | 'archived';
export type CompetitionLevel = 'campus' | 'national' | 'international';
export type CompetitionDomain = 'ai' | 'swe' | 'design' | 'business' | 'others';

export interface ProjectRatings {
  confidence: number;  // 1–5: seberapa PD njelasin ke orang
  complexity: number;  // 1–5: seberapa teknis/kompleks
  completeness: number; // 1–5: seberapa lengkap/tuntas projectnya
}

export interface Project {
  id: string;
  name: string;
  startDate: string;
  endDate?: string;
  status: ProjectStatus;
  projectType: ProjectType;
  labels: ProjectLabel[];
  isCompetition: boolean;
  techStack: string[];
  role: string;
  teamSize: number;
  ratings: ProjectRatings;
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
  domain: CompetitionDomain;
  result: string;
  award?: string;
  certificateUrl?: string;
  projectIds: string[];   // many-to-many
  descriptionShort?: string;
  createdAt: string;
  updatedAt: string;
}
