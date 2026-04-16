'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCompetitions, deleteCompetition, getProject } from '@/lib/storage';
import { Competition } from '@/lib/types';
import { Plus, Search, Trash2, Pencil, Trophy, FolderOpen } from 'lucide-react';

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

export default function CompetitionsPage() {
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [search, setSearch] = useState('');
  const [filterLevel, setFilterLevel] = useState('');
  const [filterDomain, setFilterDomain] = useState('');

  function load() {
    setCompetitions(getCompetitions());
  }

  useEffect(() => {
    load();
  }, []);

  function handleDelete(id: string, name: string) {
    if (confirm(`Delete "${name}"?`)) {
      deleteCompetition(id);
      load();
    }
  }

  const filtered = competitions
    .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.organizer.toLowerCase().includes(search.toLowerCase()))
    .filter((c) => !filterLevel || c.level === filterLevel)
    .filter((c) => !filterDomain || c.domain === filterDomain)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-brown-700">Competitions</h1>
          <p className="text-sm text-brown-400 mt-1">{competitions.length} competition{competitions.length !== 1 ? 's' : ''} total</p>
        </div>
        <Link
          href="/competitions/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-green-500 hover:bg-green-400 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Competition
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white border border-cream-200 rounded-xl p-4 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brown-300" />
          <input
            className="w-full pl-9 pr-3 py-2 text-sm border border-cream-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-green-400 text-brown-700 placeholder-brown-300"
            placeholder="Search competitions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="px-3 py-2 text-sm border border-cream-200 rounded-lg bg-white text-brown-600 focus:outline-none focus:ring-2 focus:ring-green-300"
          value={filterLevel}
          onChange={(e) => setFilterLevel(e.target.value)}
        >
          <option value="">All Levels</option>
          <option value="campus">Campus</option>
          <option value="national">National</option>
          <option value="international">International</option>
        </select>
        <select
          className="px-3 py-2 text-sm border border-cream-200 rounded-lg bg-white text-brown-600 focus:outline-none focus:ring-2 focus:ring-green-300"
          value={filterDomain}
          onChange={(e) => setFilterDomain(e.target.value)}
        >
          <option value="">All Domains</option>
          <option value="ai">AI</option>
          <option value="swe">SWE</option>
          <option value="design">Design</option>
          <option value="business">Business</option>
          <option value="others">Others</option>
        </select>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-cream-200 rounded-xl p-12 text-center">
          <Trophy className="w-8 h-8 text-brown-200 mx-auto mb-3" />
          <p className="text-sm text-brown-400">
            {competitions.length === 0 ? 'No competitions yet.' : 'No competitions match your filters.'}
          </p>
          {competitions.length === 0 && (
            <Link href="/competitions/new" className="mt-3 inline-block text-xs text-green-500 font-medium hover:underline">
              Add your first competition →
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((c) => {
            const linkedProject = c.linkedProjectId ? getProject(c.linkedProjectId) : undefined;
            return (
              <div key={c.id} className="bg-white border border-cream-200 rounded-xl p-5 hover:border-green-200 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded ${levelColor[c.level]}`}>
                        {levelLabel[c.level]}
                      </span>
                      <span className="text-xs text-brown-300 uppercase">{c.domain}</span>
                      <span className="text-xs text-brown-300">{c.date}</span>
                    </div>
                    <Link href={`/competitions/${c.id}`} className="text-base font-semibold text-brown-700 hover:text-green-500 transition-colors">
                      {c.name}
                    </Link>
                    <p className="text-sm text-brown-400 mt-0.5">{c.organizer}</p>
                    {linkedProject && (
                      <div className="flex items-center gap-1.5 mt-2">
                        <FolderOpen className="w-3 h-3 text-brown-300" />
                        <Link href={`/projects/${linkedProject.id}`} className="text-xs text-brown-400 hover:text-green-500">
                          {linkedProject.name}
                        </Link>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-sm font-semibold text-green-500">{c.result}</span>
                    {c.award && <span className="text-xs text-brown-400">{c.award}</span>}
                    <div className="flex items-center gap-2 mt-1">
                      <Link href={`/competitions/${c.id}/edit`} className="text-brown-300 hover:text-green-500 transition-colors">
                        <Pencil className="w-3.5 h-3.5" />
                      </Link>
                      <button onClick={() => handleDelete(c.id, c.name)} className="text-brown-300 hover:text-red-400 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
