'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getProjects, getCompetitions } from '@/lib/storage';
import { Project, Competition } from '@/lib/types';
import { FolderOpen, Trophy, CheckCircle, Clock, Plus, ArrowRight } from 'lucide-react';

const statusLabel: Record<string, string> = {
  in_progress: 'In Progress',
  completed: 'Completed',
  on_hold: 'On Hold',
  archived: 'Archived',
};

const domainColor: Record<string, string> = {
  ai: 'bg-green-100 text-green-600',
  swe: 'bg-cream-100 text-brown-500',
  others: 'bg-cream-200 text-brown-400',
};

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [competitions, setCompetitions] = useState<Competition[]>([]);

  useEffect(() => {
    setProjects(getProjects());
    setCompetitions(getCompetitions());
  }, []);

  const completed = projects.filter((p) => p.status === 'completed').length;
  const inProgress = projects.filter((p) => p.status === 'in_progress').length;
  const recent = [...projects].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 5);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-brown-700">Dashboard</h1>
        <p className="text-sm text-brown-400 mt-1">Overview of your portfolio</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Projects', value: projects.length, icon: FolderOpen, color: 'text-brown-500' },
          { label: 'Completed', value: completed, icon: CheckCircle, color: 'text-green-500' },
          { label: 'In Progress', value: inProgress, icon: Clock, color: 'text-brown-300' },
          { label: 'Competitions', value: competitions.length, icon: Trophy, color: 'text-brown-400' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white border border-cream-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-brown-400">{label}</span>
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <p className="text-3xl font-semibold text-brown-700">{value}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex gap-3">
        <Link
          href="/projects/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-green-500 hover:bg-green-400 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Project
        </Link>
        <Link
          href="/competitions/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-cream-100 hover:bg-cream-200 text-brown-600 text-sm font-medium rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Competition
        </Link>
      </div>

      {/* Recent Projects */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-brown-700">Recent Projects</h2>
          <Link href="/projects" className="flex items-center gap-1 text-xs text-green-500 hover:text-green-400 font-medium">
            View all <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="bg-white border border-cream-200 rounded-xl p-10 text-center">
            <FolderOpen className="w-8 h-8 text-brown-200 mx-auto mb-3" />
            <p className="text-sm text-brown-400">No projects yet.</p>
            <Link href="/projects/new" className="mt-3 inline-block text-xs text-green-500 font-medium hover:underline">
              Add your first project →
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {recent.map((p) => (
              <Link
                key={p.id}
                href={`/projects/${p.id}`}
                className="flex items-center justify-between bg-white border border-cream-200 rounded-xl px-5 py-4 hover:border-green-300 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded ${domainColor[p.domain]}`}>
                    {p.domain.toUpperCase()}{p.aiSubdomain ? ` · ${p.aiSubdomain.toUpperCase()}` : ''}
                  </span>
                  <span className="text-sm font-medium text-brown-700 truncate">{p.name}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0 ml-4">
                  <span className="text-xs text-brown-400">{statusLabel[p.status]}</span>
                  <ArrowRight className="w-4 h-4 text-brown-200 group-hover:text-green-400 transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
