'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Project, ProjectType, ProjectLabel, ProjectStatus } from '@/lib/types';
import TagInput from './TagInput';
import StarRating from './StarRating';

type FormData = Omit<Project, 'id' | 'createdAt' | 'updatedAt'>;

interface ProjectFormProps {
  initial?: Partial<FormData>;
  onSubmit: (data: FormData) => void;
  submitLabel?: string;
}

const ALL_LABELS: { value: ProjectLabel; display: string }[] = [
  { value: 'nlp', display: 'NLP' },
  { value: 'cv', display: 'CV' },
  { value: 'ml', display: 'ML' },
  { value: 'ir', display: 'IR' },
  { value: 'swe', display: 'SWE' },
];

const defaultValues: FormData = {
  name: '',
  startDate: '',
  endDate: undefined,
  status: 'in_progress',
  projectType: 'personal',
  labels: [],
  isCompetition: false,
  techStack: [],
  role: '',
  teamSize: 1,
  ratings: { confidence: 0, complexity: 0, completeness: 0 },
  githubUrl: '',
  demoUrl: '',
  paperUrl: '',
  outcomeMetric: '',
  descriptionShort: '',
  descriptionLong: '',
};

const inputClass =
  'w-full px-3 py-2 text-sm border border-cream-200 rounded-lg bg-white text-brown-700 placeholder-brown-300 focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-green-400';

const selectClass =
  'w-full px-3 py-2 text-sm border border-cream-200 rounded-lg bg-white text-brown-700 focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-green-400';

const labelClass = 'block text-xs font-medium text-brown-500 mb-1';

export default function ProjectForm({ initial, onSubmit, submitLabel = 'Save Project' }: ProjectFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormData>({ ...defaultValues, ...initial });

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function toggleLabel(label: ProjectLabel) {
    const current = form.labels;
    set('labels', current.includes(label) ? current.filter((l) => l !== label) : [...current, label]);
  }

  function setRating(key: keyof FormData['ratings'], value: number) {
    set('ratings', { ...form.ratings, [key]: value });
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
          <label className={labelClass}>Project Name *</label>
          <input
            className={inputClass}
            required
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
            placeholder="e.g. Sentiment Analysis with BERT"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Start Date *</label>
            <input type="date" className={inputClass} required value={form.startDate} onChange={(e) => set('startDate', e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>End Date</label>
            <input type="date" className={inputClass} value={form.endDate ?? ''} onChange={(e) => set('endDate', e.target.value || undefined)} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Status</label>
            <select className={selectClass} value={form.status} onChange={(e) => set('status', e.target.value as ProjectStatus)}>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="on_hold">On Hold</option>
              <option value="archived">Archived</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Project Type</label>
            <select className={selectClass} value={form.projectType} onChange={(e) => set('projectType', e.target.value as ProjectType)}>
              <option value="personal">Personal Project</option>
              <option value="research">Research</option>
              <option value="work">Work Project</option>
              <option value="school">Tugas Sekolah / Kuliah</option>
            </select>
          </div>
        </div>
      </section>

      {/* Labels */}
      <section className="bg-white border border-cream-200 rounded-xl p-5 space-y-3">
        <h2 className="text-sm font-semibold text-brown-600 uppercase tracking-wide">Labels</h2>
        <p className="text-xs text-brown-400">Pilih semua yang relevan</p>
        <div className="flex flex-wrap gap-2">
          {ALL_LABELS.map(({ value, display }) => {
            const active = form.labels.includes(value);
            return (
              <button
                key={value}
                type="button"
                onClick={() => toggleLabel(value)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${
                  active
                    ? 'bg-green-500 text-white border-green-500'
                    : 'bg-white text-brown-500 border-cream-200 hover:border-green-300 hover:text-green-500'
                }`}
              >
                {display}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 pt-1">
          <input
            id="isCompetition"
            type="checkbox"
            className="w-4 h-4 accent-green-500"
            checked={form.isCompetition}
            onChange={(e) => set('isCompetition', e.target.checked)}
          />
          <label htmlFor="isCompetition" className="text-sm text-brown-600 cursor-pointer">
            Project ini dilombakan
          </label>
        </div>
      </section>

      {/* Team & Tech */}
      <section className="bg-white border border-cream-200 rounded-xl p-5 space-y-4">
        <h2 className="text-sm font-semibold text-brown-600 uppercase tracking-wide">Team & Tech</h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Your Role</label>
            <input className={inputClass} value={form.role} onChange={(e) => set('role', e.target.value)} placeholder="e.g. Lead Developer" />
          </div>
          <div>
            <label className={labelClass}>Team Size</label>
            <input type="number" min={1} className={inputClass} value={form.teamSize} onChange={(e) => set('teamSize', parseInt(e.target.value) || 1)} />
          </div>
        </div>

        <div>
          <label className={labelClass}>Tech Stack (press Enter to add)</label>
          <TagInput value={form.techStack} onChange={(tags) => set('techStack', tags)} placeholder="e.g. Python, PyTorch..." />
        </div>
      </section>

      {/* Ratings */}
      <section className="bg-white border border-cream-200 rounded-xl p-5 space-y-4">
        <h2 className="text-sm font-semibold text-brown-600 uppercase tracking-wide">Self Rating</h2>
        <StarRating
          label="Confidence"
          hint="Seberapa PD njelasin project ini ke orang lain"
          value={form.ratings.confidence}
          onChange={(v) => setRating('confidence', v)}
        />
        <StarRating
          label="Complexity"
          hint="Seberapa teknis / kompleks project ini"
          value={form.ratings.complexity}
          onChange={(v) => setRating('complexity', v)}
        />
        <StarRating
          label="Completeness"
          hint="Seberapa lengkap / tuntas project ini"
          value={form.ratings.completeness}
          onChange={(v) => setRating('completeness', v)}
        />
      </section>

      {/* Links */}
      <section className="bg-white border border-cream-200 rounded-xl p-5 space-y-4">
        <h2 className="text-sm font-semibold text-brown-600 uppercase tracking-wide">Links</h2>
        <div>
          <label className={labelClass}>GitHub URL</label>
          <input type="url" className={inputClass} value={form.githubUrl ?? ''} onChange={(e) => set('githubUrl', e.target.value)} placeholder="https://github.com/..." />
        </div>
        <div>
          <label className={labelClass}>Demo URL</label>
          <input type="url" className={inputClass} value={form.demoUrl ?? ''} onChange={(e) => set('demoUrl', e.target.value)} placeholder="https://..." />
        </div>
        <div>
          <label className={labelClass}>Paper / Doc URL</label>
          <input type="url" className={inputClass} value={form.paperUrl ?? ''} onChange={(e) => set('paperUrl', e.target.value)} placeholder="https://..." />
        </div>
      </section>

      {/* Description */}
      <section className="bg-white border border-cream-200 rounded-xl p-5 space-y-4">
        <h2 className="text-sm font-semibold text-brown-600 uppercase tracking-wide">Description</h2>
        <div>
          <label className={labelClass}>Short Summary</label>
          <input className={inputClass} value={form.descriptionShort ?? ''} onChange={(e) => set('descriptionShort', e.target.value)} placeholder="1–2 sentences about the project" />
        </div>
        <div>
          <label className={labelClass}>Outcome / Impact</label>
          <input className={inputClass} value={form.outcomeMetric ?? ''} onChange={(e) => set('outcomeMetric', e.target.value)} placeholder="e.g. Achieved 94% accuracy, 500 active users" />
        </div>
        <div>
          <label className={labelClass}>Full Description</label>
          <textarea rows={5} className={inputClass + ' resize-none'} value={form.descriptionLong ?? ''} onChange={(e) => set('descriptionLong', e.target.value)} placeholder="Detailed description, approach, challenges..." />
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
