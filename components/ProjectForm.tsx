'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Project, ProjectType, ProjectDomain, AiSubdomain, ProjectStatus } from '@/lib/types';
import TagInput from './TagInput';

type FormData = Omit<Project, 'id' | 'createdAt' | 'updatedAt'>;

interface ProjectFormProps {
  initial?: Partial<FormData>;
  onSubmit: (data: FormData) => void;
  submitLabel?: string;
}

const defaultValues: FormData = {
  name: '',
  startDate: '',
  endDate: '',
  status: 'in_progress',
  projectType: 'personal',
  domain: 'swe',
  aiSubdomain: undefined,
  isCompetition: false,
  techStack: [],
  role: '',
  teamSize: 1,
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
            <input
              type="date"
              className={inputClass}
              required
              value={form.startDate}
              onChange={(e) => set('startDate', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>End Date</label>
            <input
              type="date"
              className={inputClass}
              value={form.endDate ?? ''}
              onChange={(e) => set('endDate', e.target.value || undefined)}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Status</label>
          <select className={selectClass} value={form.status} onChange={(e) => set('status', e.target.value as ProjectStatus)}>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="on_hold">On Hold</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </section>

      {/* Classification */}
      <section className="bg-white border border-cream-200 rounded-xl p-5 space-y-4">
        <h2 className="text-sm font-semibold text-brown-600 uppercase tracking-wide">Classification</h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Project Type</label>
            <select className={selectClass} value={form.projectType} onChange={(e) => set('projectType', e.target.value as ProjectType)}>
              <option value="personal">Personal Project</option>
              <option value="research">Research</option>
              <option value="work">Work Project</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Domain</label>
            <select className={selectClass} value={form.domain} onChange={(e) => set('domain', e.target.value as ProjectDomain)}>
              <option value="ai">AI</option>
              <option value="swe">SWE</option>
              <option value="others">Others</option>
            </select>
          </div>
        </div>

        {form.domain === 'ai' && (
          <div>
            <label className={labelClass}>AI Subdomain</label>
            <select className={selectClass} value={form.aiSubdomain ?? ''} onChange={(e) => set('aiSubdomain', e.target.value as AiSubdomain || undefined)}>
              <option value="">— Select —</option>
              <option value="nlp">NLP</option>
              <option value="cv">Computer Vision</option>
              <option value="ml">Machine Learning</option>
              <option value="other">Other</option>
            </select>
          </div>
        )}

        <div className="flex items-center gap-2">
          <input
            id="isCompetition"
            type="checkbox"
            className="w-4 h-4 accent-green-500"
            checked={form.isCompetition}
            onChange={(e) => set('isCompetition', e.target.checked)}
          />
          <label htmlFor="isCompetition" className="text-sm text-brown-600 cursor-pointer">
            This project is for a competition
          </label>
        </div>
      </section>

      {/* Team & Tech */}
      <section className="bg-white border border-cream-200 rounded-xl p-5 space-y-4">
        <h2 className="text-sm font-semibold text-brown-600 uppercase tracking-wide">Team & Tech</h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Your Role</label>
            <input
              className={inputClass}
              value={form.role}
              onChange={(e) => set('role', e.target.value)}
              placeholder="e.g. Lead Developer"
            />
          </div>
          <div>
            <label className={labelClass}>Team Size</label>
            <input
              type="number"
              min={1}
              className={inputClass}
              value={form.teamSize}
              onChange={(e) => set('teamSize', parseInt(e.target.value) || 1)}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Tech Stack (press Enter to add)</label>
          <TagInput value={form.techStack} onChange={(tags) => set('techStack', tags)} placeholder="e.g. Python, PyTorch..." />
        </div>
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
          <input
            className={inputClass}
            value={form.descriptionShort ?? ''}
            onChange={(e) => set('descriptionShort', e.target.value)}
            placeholder="1–2 sentences about the project"
          />
        </div>
        <div>
          <label className={labelClass}>Outcome / Impact</label>
          <input
            className={inputClass}
            value={form.outcomeMetric ?? ''}
            onChange={(e) => set('outcomeMetric', e.target.value)}
            placeholder="e.g. Achieved 94% accuracy, 500 active users"
          />
        </div>
        <div>
          <label className={labelClass}>Full Description</label>
          <textarea
            rows={5}
            className={inputClass + ' resize-none'}
            value={form.descriptionLong ?? ''}
            onChange={(e) => set('descriptionLong', e.target.value)}
            placeholder="Detailed description, approach, challenges..."
          />
        </div>
      </section>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          className="px-5 py-2.5 bg-green-500 hover:bg-green-400 text-white text-sm font-medium rounded-lg transition-colors"
        >
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-5 py-2.5 bg-cream-100 hover:bg-cream-200 text-brown-600 text-sm font-medium rounded-lg transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
