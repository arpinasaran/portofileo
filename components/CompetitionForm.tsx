'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Competition, CompetitionLevel, CompetitionDomain } from '@/lib/types';
import { getProjects } from '@/lib/storage';

type FormData = Omit<Competition, 'id' | 'createdAt' | 'updatedAt'>;

interface CompetitionFormProps {
  initial?: Partial<FormData>;
  onSubmit: (data: FormData) => void;
  submitLabel?: string;
}

const defaultValues: FormData = {
  name: '',
  organizer: '',
  date: '',
  level: 'national',
  domain: 'ai',
  result: '',
  award: '',
  certificateUrl: '',
  projectIds: [],
  descriptionShort: '',
};

const inputClass =
  'w-full px-3 py-2 text-sm border border-cream-200 rounded-lg bg-white text-brown-700 placeholder-brown-300 focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-green-400';

const selectClass =
  'w-full px-3 py-2 text-sm border border-cream-200 rounded-lg bg-white text-brown-700 focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-green-400';

const labelClass = 'block text-xs font-medium text-brown-500 mb-1';

export default function CompetitionForm({ initial, onSubmit, submitLabel = 'Save Competition' }: CompetitionFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormData>({ ...defaultValues, ...initial });
  const projects = getProjects();

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function toggleProject(id: string) {
    const current = form.projectIds;
    set('projectIds', current.includes(id) ? current.filter((p) => p !== id) : [...current, id]);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <section className="bg-white border border-cream-200 rounded-xl p-5 space-y-4">
        <h2 className="text-sm font-semibold text-brown-600 uppercase tracking-wide">Basic Info</h2>

        <div>
          <label className={labelClass}>Competition Name *</label>
          <input className={inputClass} required value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Gemastik XVII — Data Mining" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Organizer *</label>
            <input className={inputClass} required value={form.organizer} onChange={(e) => set('organizer', e.target.value)} placeholder="e.g. Kemdikbud" />
          </div>
          <div>
            <label className={labelClass}>Date *</label>
            <input type="date" className={inputClass} required value={form.date} onChange={(e) => set('date', e.target.value)} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Level</label>
            <select className={selectClass} value={form.level} onChange={(e) => set('level', e.target.value as CompetitionLevel)}>
              <option value="campus">Campus</option>
              <option value="national">National</option>
              <option value="international">International</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Domain</label>
            <select className={selectClass} value={form.domain} onChange={(e) => set('domain', e.target.value as CompetitionDomain)}>
              <option value="ai">AI</option>
              <option value="swe">SWE</option>
              <option value="design">Design</option>
              <option value="business">Business</option>
              <option value="others">Others</option>
            </select>
          </div>
        </div>
      </section>

      {/* Result */}
      <section className="bg-white border border-cream-200 rounded-xl p-5 space-y-4">
        <h2 className="text-sm font-semibold text-brown-600 uppercase tracking-wide">Result</h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Result *</label>
            <input className={inputClass} required value={form.result} onChange={(e) => set('result', e.target.value)} placeholder="e.g. 1st Place, Top 10, Finalis" />
          </div>
          <div>
            <label className={labelClass}>Award</label>
            <input className={inputClass} value={form.award ?? ''} onChange={(e) => set('award', e.target.value)} placeholder="e.g. Gold Medal" />
          </div>
        </div>

        <div>
          <label className={labelClass}>Certificate URL</label>
          <input type="url" className={inputClass} value={form.certificateUrl ?? ''} onChange={(e) => set('certificateUrl', e.target.value)} placeholder="https://..." />
        </div>
      </section>

      {/* Linked Projects (many-to-many) */}
      <section className="bg-white border border-cream-200 rounded-xl p-5 space-y-3">
        <h2 className="text-sm font-semibold text-brown-600 uppercase tracking-wide">Linked Projects</h2>
        <p className="text-xs text-brown-400">Pilih semua project yang dipakai di lomba ini</p>

        {projects.length === 0 ? (
          <p className="text-sm text-brown-300 italic">Belum ada project. Tambah project dulu.</p>
        ) : (
          <div className="space-y-2">
            {projects.map((p) => {
              const checked = form.projectIds.includes(p.id);
              return (
                <label
                  key={p.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                    checked ? 'border-green-300 bg-green-50' : 'border-cream-200 hover:border-green-200'
                  }`}
                >
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-green-500"
                    checked={checked}
                    onChange={() => toggleProject(p.id)}
                  />
                  <div>
                    <p className="text-sm font-medium text-brown-700">{p.name}</p>
                    <p className="text-xs text-brown-400">
                      {p.labels.length > 0 ? p.labels.map((l) => l.toUpperCase()).join(' · ') : 'No labels'} · {p.projectType}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        )}

        <div>
          <label className={labelClass}>Notes</label>
          <input className={inputClass} value={form.descriptionShort ?? ''} onChange={(e) => set('descriptionShort', e.target.value)} placeholder="Brief notes about this competition" />
        </div>
      </section>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <button type="submit" className="px-5 py-2.5 bg-green-500 hover:bg-green-400 text-white text-sm font-medium rounded-lg transition-colors">
          {submitLabel}
        </button>
        <button type="button" onClick={() => router.back()} className="px-5 py-2.5 bg-cream-100 hover:bg-cream-200 text-brown-600 text-sm font-medium rounded-lg transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
}
