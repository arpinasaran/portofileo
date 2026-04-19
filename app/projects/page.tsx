'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getProjects, deleteProject } from '@/lib/storage';
import { Project } from '@/lib/types';
import { Plus, Search, Trash2, Pencil, FolderOpen, ExternalLink, Trophy, Star } from 'lucide-react';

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
  school: 'Sekolah',
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState('');
  const [filterLabel, setFilterLabel] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  function load() { setProjects(getProjects()); }
  useEffect(() => { load(); }, []);

  function handleDelete(id: string, name: string) {
    if (confirm(`Delete "${name}"?`)) { deleteProject(id); load(); }
  }

  const filtered = projects
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.descriptionShort ?? '').toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) => !filterLabel || p.labels.includes(filterLabel as Project['labels'][number]))
    .filter((p) => !filterType || p.projectType === filterType)
    .filter((p) => !filterStatus || p.status === filterStatus)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-brown-700">Projects</h1>
          <p className="text-sm text-brown-400 mt-1">{projects.length} project{projects.length !== 1 ? 's' : ''} total</p>
        </div>
        <Link href="/projects/new" className="flex items-center gap-2 px-4 py-2.5 bg-green-500 hover:bg-green-400 text-white text-sm font-medium rounded-lg transition-colors">
          <Plus className="w-4 h-4" /> New Project
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white border border-cream-200 rounded-xl p-4 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brown-300" />
          <input
            className="w-full pl-9 pr-3 py-2 text-sm border border-cream-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-green-400 text-brown-700 placeholder-brown-300"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="px-3 py-2 text-sm border border-cream-200 rounded-lg bg-white text-brown-600 focus:outline-none focus:ring-2 focus:ring-green-300" value={filterLabel} onChange={(e) => setFilterLabel(e.target.value)}>
          <option value="">All Labels</option>
          <option value="nlp">NLP</option>
          <option value="cv">CV</option>
          <option value="ml">ML</option>
          <option value="ir">IR</option>
          <option value="swe">SWE</option>
        </select>
        <select className="px-3 py-2 text-sm border border-cream-200 rounded-lg bg-white text-brown-600 focus:outline-none focus:ring-2 focus:ring-green-300" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="">All Types</option>
          <option value="personal">Personal</option>
          <option value="research">Research</option>
          <option value="work">Work</option>
          <option value="school">Sekolah</option>
        </select>
        <select className="px-3 py-2 text-sm border border-cream-200 rounded-lg bg-white text-brown-600 focus:outline-none focus:ring-2 focus:ring-green-300" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="on_hold">On Hold</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-cream-200 rounded-xl p-12 text-center">
          <FolderOpen className="w-8 h-8 text-brown-200 mx-auto mb-3" />
          <p className="text-sm text-brown-400">{projects.length === 0 ? 'No projects yet.' : 'No projects match your filters.'}</p>
          {projects.length === 0 && (
            <Link href="/projects/new" className="mt-3 inline-block text-xs text-green-500 font-medium hover:underline">Add your first project →</Link>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((p) => (
            <div key={p.id} className="bg-white border border-cream-200 rounded-xl p-5 hover:border-green-200 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1.5">
                    {p.labels.map((l) => (
                      <span key={l} className="text-xs font-medium px-2 py-0.5 rounded bg-green-100 text-green-600">
                        {l.toUpperCase()}
                      </span>
                    ))}
                    <span className="text-xs text-brown-300">{typeLabel[p.projectType]}</span>
                    {p.isCompetition && (
                      <span className="flex items-center gap-1 text-xs text-brown-400">
                        <Trophy className="w-3 h-3" /> Competition
                      </span>
                    )}
                  </div>
                  <Link href={`/projects/${p.id}`} className="text-base font-semibold text-brown-700 hover:text-green-500 transition-colors">
                    {p.name}
                  </Link>
                  {p.descriptionShort && (
                    <p className="text-sm text-brown-400 mt-1 line-clamp-1">{p.descriptionShort}</p>
                  )}
                  {p.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {p.techStack.slice(0, 5).map((t) => (
                        <span key={t} className="text-xs bg-cream-100 text-brown-400 px-1.5 py-0.5 rounded">{t}</span>
                      ))}
                      {p.techStack.length > 5 && <span className="text-xs text-brown-300">+{p.techStack.length - 5}</span>}
                    </div>
                  )}
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded ${statusColor[p.status]}`}>
                    {statusLabel[p.status]}
                  </span>
                  {p.ratings?.confidence > 0 && (
                    <div className="flex items-center gap-0.5">
                      {[1,2,3,4,5].map((n) => (
                        <Star key={n} className={`w-3 h-3 ${n <= p.ratings.confidence ? 'fill-green-400 text-green-400' : 'text-cream-200'}`} />
                      ))}
                    </div>
                  )}
                  <div className="flex items-center gap-2 mt-1">
                    {p.githubUrl && (
                      <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="text-brown-300 hover:text-brown-500">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <Link href={`/projects/${p.id}/edit`} className="text-brown-300 hover:text-green-500 transition-colors">
                      <Pencil className="w-3.5 h-3.5" />
                    </Link>
                    <button onClick={() => handleDelete(p.id, p.name)} className="text-brown-300 hover:text-red-400 transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
