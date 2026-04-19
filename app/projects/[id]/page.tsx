'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getProject, deleteProject, getCompetitionsForProject } from '@/lib/storage';
import { Project, Competition } from '@/lib/types';
import { Pencil, Trash2, ArrowLeft, GitBranch, Globe, FileText, Trophy, Users, Calendar, Star } from 'lucide-react';

const statusLabel: Record<string, string> = {
  in_progress: 'In Progress',
  completed: 'Completed',
  on_hold: 'On Hold',
  archived: 'Archived',
};

const statusColor: Record<string, string> = {
  in_progress: 'bg-green-100 text-green-600',
  completed: 'bg-green-500 text-white',
  on_hold: 'bg-cream-200 text-brown-400',
  archived: 'bg-cream-100 text-brown-300',
};

const typeLabel: Record<string, string> = {
  personal: 'Personal',
  research: 'Research',
  work: 'Work',
  school: 'Tugas Sekolah',
};

function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="text-xs text-brown-400 w-28 shrink-0 pt-0.5">{label}</span>
      <span className="text-sm text-brown-700">{children}</span>
    </div>
  );
}

function RatingRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-brown-500">{label}</span>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star
            key={n}
            className={`w-4 h-4 ${n <= value ? 'fill-green-400 text-green-400' : 'text-cream-200'}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [linkedComps, setLinkedComps] = useState<Competition[]>([]);

  useEffect(() => {
    const p = getProject(id);
    if (!p) { router.replace('/projects'); return; }
    setProject(p);
    setLinkedComps(getCompetitionsForProject(id));
  }, [id, router]);

  if (!project) return null;

  function handleDelete() {
    if (confirm(`Delete "${project!.name}"?`)) {
      deleteProject(id);
      router.push('/projects');
    }
  }

  const hasRatings = project.ratings && (project.ratings.confidence || project.ratings.complexity || project.ratings.completeness);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/projects" className="flex items-center gap-1.5 text-sm text-brown-400 hover:text-brown-600 w-fit">
        <ArrowLeft className="w-4 h-4" /> Back to Projects
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <span className={`text-xs font-medium px-2 py-0.5 rounded ${statusColor[project.status]}`}>
              {statusLabel[project.status]}
            </span>
            <span className="text-xs text-brown-300">{typeLabel[project.projectType]}</span>
            {project.isCompetition && (
              <span className="flex items-center gap-1 text-xs text-brown-400">
                <Trophy className="w-3 h-3" /> Competition
              </span>
            )}
          </div>
          <h1 className="text-2xl font-semibold text-brown-700">{project.name}</h1>
          {project.descriptionShort && (
            <p className="text-sm text-brown-400 mt-2">{project.descriptionShort}</p>
          )}
          {project.labels.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {project.labels.map((l) => (
                <span key={l} className="text-xs font-medium px-2 py-0.5 bg-green-100 text-green-600 rounded">
                  {l.toUpperCase()}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link href={`/projects/${id}/edit`} className="flex items-center gap-1.5 px-3 py-2 text-sm text-brown-600 bg-cream-100 hover:bg-cream-200 rounded-lg transition-colors">
            <Pencil className="w-3.5 h-3.5" /> Edit
          </Link>
          <button onClick={handleDelete} className="flex items-center gap-1.5 px-3 py-2 text-sm text-red-400 bg-red-50 hover:bg-red-100 rounded-lg transition-colors">
            <Trash2 className="w-3.5 h-3.5" /> Delete
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="bg-white border border-cream-200 rounded-xl p-5 space-y-3">
        <InfoRow label="Period">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-brown-300" />
            {project.startDate}{project.endDate ? ` → ${project.endDate}` : ' → present'}
          </span>
        </InfoRow>
        <InfoRow label="Team">
          <span className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-brown-300" />
            {project.role || '—'} · {project.teamSize} {project.teamSize === 1 ? 'person' : 'people'}
          </span>
        </InfoRow>
        {project.outcomeMetric && (
          <InfoRow label="Outcome">{project.outcomeMetric}</InfoRow>
        )}
      </div>

      {/* Self Rating */}
      {hasRatings && (
        <div className="bg-white border border-cream-200 rounded-xl p-5 space-y-3">
          <h2 className="text-xs font-semibold text-brown-500 uppercase tracking-wide">Self Rating</h2>
          <RatingRow label="Confidence" value={project.ratings.confidence} />
          <RatingRow label="Complexity" value={project.ratings.complexity} />
          <RatingRow label="Completeness" value={project.ratings.completeness} />
        </div>
      )}

      {/* Tech Stack */}
      {project.techStack.length > 0 && (
        <div className="bg-white border border-cream-200 rounded-xl p-5">
          <h2 className="text-xs font-semibold text-brown-500 uppercase tracking-wide mb-3">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((t) => (
              <span key={t} className="text-sm bg-cream-100 text-brown-500 px-3 py-1 rounded-lg">{t}</span>
            ))}
          </div>
        </div>
      )}

      {/* Links */}
      {(project.githubUrl || project.demoUrl || project.paperUrl) && (
        <div className="bg-white border border-cream-200 rounded-xl p-5">
          <h2 className="text-xs font-semibold text-brown-500 uppercase tracking-wide mb-3">Links</h2>
          <div className="space-y-2">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-green-500 hover:text-green-400">
                <GitBranch className="w-4 h-4" /> {project.githubUrl}
              </a>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-green-500 hover:text-green-400">
                <Globe className="w-4 h-4" /> {project.demoUrl}
              </a>
            )}
            {project.paperUrl && (
              <a href={project.paperUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-green-500 hover:text-green-400">
                <FileText className="w-4 h-4" /> {project.paperUrl}
              </a>
            )}
          </div>
        </div>
      )}

      {/* Full Description */}
      {project.descriptionLong && (
        <div className="bg-white border border-cream-200 rounded-xl p-5">
          <h2 className="text-xs font-semibold text-brown-500 uppercase tracking-wide mb-3">Description</h2>
          <p className="text-sm text-brown-600 leading-relaxed whitespace-pre-wrap">{project.descriptionLong}</p>
        </div>
      )}

      {/* Linked Competitions */}
      {linkedComps.length > 0 && (
        <div className="bg-white border border-cream-200 rounded-xl p-5">
          <h2 className="text-xs font-semibold text-brown-500 uppercase tracking-wide mb-3">Competitions</h2>
          <div className="space-y-2">
            {linkedComps.map((c) => (
              <Link key={c.id} href={`/competitions/${c.id}`} className="flex items-center justify-between p-3 bg-cream-50 rounded-lg hover:bg-cream-100 transition-colors">
                <div>
                  <p className="text-sm font-medium text-brown-700">{c.name}</p>
                  <p className="text-xs text-brown-400">{c.organizer} · {c.level}</p>
                </div>
                <span className="text-sm font-medium text-green-500">{c.result}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
