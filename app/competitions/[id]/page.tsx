'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getCompetition, deleteCompetition, getProject } from '@/lib/storage';
import { Competition, Project } from '@/lib/types';
import { Pencil, Trash2, ArrowLeft, Trophy, Calendar, FolderOpen, ExternalLink } from 'lucide-react';

const levelColor: Record<string, string> = {
  campus: 'bg-cream-100 text-brown-400',
  national: 'bg-green-100 text-green-600',
  international: 'bg-green-500 text-white',
};

const levelLabel: Record<string, string> = {
  campus: 'Campus',
  national: 'National',
  international: 'International',
};

function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="text-xs text-brown-400 w-28 shrink-0 pt-0.5">{label}</span>
      <span className="text-sm text-brown-700">{children}</span>
    </div>
  );
}

export default function CompetitionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [competition, setCompetition] = useState<Competition | null>(null);
  const [linkedProjects, setLinkedProjects] = useState<Project[]>([]);

  useEffect(() => {
    const c = getCompetition(id);
    if (!c) { router.replace('/competitions'); return; }
    setCompetition(c);
    setLinkedProjects(
      (c.projectIds ?? []).map((pid) => getProject(pid)).filter(Boolean) as Project[]
    );
  }, [id, router]);

  if (!competition) return null;

  function handleDelete() {
    if (confirm(`Delete "${competition!.name}"?`)) {
      deleteCompetition(id);
      router.push('/competitions');
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/competitions" className="flex items-center gap-1.5 text-sm text-brown-400 hover:text-brown-600 w-fit">
        <ArrowLeft className="w-4 h-4" /> Back to Competitions
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-xs font-medium px-2 py-0.5 rounded ${levelColor[competition.level]}`}>
              {levelLabel[competition.level]}
            </span>
            <span className="text-xs text-brown-300 uppercase">{competition.domain}</span>
          </div>
          <h1 className="text-2xl font-semibold text-brown-700">{competition.name}</h1>
          <p className="text-sm text-brown-400 mt-1">{competition.organizer}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link href={`/competitions/${id}/edit`} className="flex items-center gap-1.5 px-3 py-2 text-sm text-brown-600 bg-cream-100 hover:bg-cream-200 rounded-lg transition-colors">
            <Pencil className="w-3.5 h-3.5" /> Edit
          </Link>
          <button onClick={handleDelete} className="flex items-center gap-1.5 px-3 py-2 text-sm text-red-400 bg-red-50 hover:bg-red-100 rounded-lg transition-colors">
            <Trash2 className="w-3.5 h-3.5" /> Delete
          </button>
        </div>
      </div>

      {/* Result highlight */}
      <div className="bg-green-50 border border-green-100 rounded-xl p-5 flex items-center gap-4">
        <Trophy className="w-8 h-8 text-green-400 shrink-0" />
        <div>
          <p className="text-xl font-semibold text-green-600">{competition.result}</p>
          {competition.award && <p className="text-sm text-green-500">{competition.award}</p>}
        </div>
      </div>

      {/* Details */}
      <div className="bg-white border border-cream-200 rounded-xl p-5 space-y-3">
        <InfoRow label="Date">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-brown-300" />
            {competition.date}
          </span>
        </InfoRow>
        <InfoRow label="Level">{levelLabel[competition.level]}</InfoRow>
        <InfoRow label="Domain">{competition.domain.toUpperCase()}</InfoRow>
        {competition.descriptionShort && (
          <InfoRow label="Notes">{competition.descriptionShort}</InfoRow>
        )}
      </div>

      {/* Certificate */}
      {competition.certificateUrl && (
        <div className="bg-white border border-cream-200 rounded-xl p-5">
          <h2 className="text-xs font-semibold text-brown-500 uppercase tracking-wide mb-3">Certificate</h2>
          <a href={competition.certificateUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-green-500 hover:text-green-400">
            <ExternalLink className="w-4 h-4" /> View Certificate
          </a>
        </div>
      )}

      {/* Linked Projects */}
      {linkedProjects.length > 0 && (
        <div className="bg-white border border-cream-200 rounded-xl p-5">
          <h2 className="text-xs font-semibold text-brown-500 uppercase tracking-wide mb-3">
            Linked Projects ({linkedProjects.length})
          </h2>
          <div className="space-y-2">
            {linkedProjects.map((p) => (
              <Link key={p.id} href={`/projects/${p.id}`} className="flex items-center gap-3 p-3 bg-cream-50 rounded-lg hover:bg-cream-100 transition-colors">
                <FolderOpen className="w-4 h-4 text-brown-300 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-brown-700">{p.name}</p>
                  <p className="text-xs text-brown-400">
                    {p.labels.length > 0 ? p.labels.map((l) => l.toUpperCase()).join(' · ') : 'No labels'} · {p.projectType}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
