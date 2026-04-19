import { Project, Competition } from './types';

const KEYS = {
  projects: 'portofileo:projects',
  competitions: 'portofileo:competitions',
} as const;

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// --- Projects ---

export function getProjects(): Project[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(KEYS.projects);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getProject(id: string): Project | undefined {
  return getProjects().find((p) => p.id === id);
}

export function saveProject(data: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Project {
  const projects = getProjects();
  const now = new Date().toISOString();
  const project: Project = { ...data, id: generateId(), createdAt: now, updatedAt: now };
  localStorage.setItem(KEYS.projects, JSON.stringify([...projects, project]));
  return project;
}

export function updateProject(id: string, data: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Project | null {
  const projects = getProjects();
  const idx = projects.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const updated: Project = { ...projects[idx], ...data, id, updatedAt: new Date().toISOString() };
  projects[idx] = updated;
  localStorage.setItem(KEYS.projects, JSON.stringify(projects));
  return updated;
}

export function deleteProject(id: string): void {
  const projects = getProjects().filter((p) => p.id !== id);
  localStorage.setItem(KEYS.projects, JSON.stringify(projects));
  // Remove this project from all competitions
  const competitions = getCompetitions().map((c) => ({
    ...c,
    projectIds: c.projectIds.filter((pid) => pid !== id),
  }));
  localStorage.setItem(KEYS.competitions, JSON.stringify(competitions));
}

// --- Competitions ---

export function getCompetitions(): Competition[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(KEYS.competitions);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getCompetition(id: string): Competition | undefined {
  return getCompetitions().find((c) => c.id === id);
}

/** All competitions that include a given project */
export function getCompetitionsForProject(projectId: string): Competition[] {
  return getCompetitions().filter((c) => c.projectIds.includes(projectId));
}

export function saveCompetition(data: Omit<Competition, 'id' | 'createdAt' | 'updatedAt'>): Competition {
  const competitions = getCompetitions();
  const now = new Date().toISOString();
  const competition: Competition = { ...data, id: generateId(), createdAt: now, updatedAt: now };
  localStorage.setItem(KEYS.competitions, JSON.stringify([...competitions, competition]));
  return competition;
}

export function updateCompetition(id: string, data: Omit<Competition, 'id' | 'createdAt' | 'updatedAt'>): Competition | null {
  const competitions = getCompetitions();
  const idx = competitions.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  const updated: Competition = { ...competitions[idx], ...data, id, updatedAt: new Date().toISOString() };
  competitions[idx] = updated;
  localStorage.setItem(KEYS.competitions, JSON.stringify(competitions));
  return updated;
}

export function deleteCompetition(id: string): void {
  const competitions = getCompetitions().filter((c) => c.id !== id);
  localStorage.setItem(KEYS.competitions, JSON.stringify(competitions));
}
