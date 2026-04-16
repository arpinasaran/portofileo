'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getProject, updateProject } from '@/lib/storage';
import { Project } from '@/lib/types';
import ProjectForm from '@/components/ProjectForm';
import { ArrowLeft } from 'lucide-react';

type FormData = Omit<Project, 'id' | 'createdAt' | 'updatedAt'>;

export default function EditProjectPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    const p = getProject(id);
    if (!p) { router.replace('/projects'); return; }
    setProject(p);
  }, [id, router]);

  if (!project) return null;

  function handleSubmit(data: FormData) {
    updateProject(id, data);
    router.push(`/projects/${id}`);
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href={`/projects/${id}`} className="flex items-center gap-1.5 text-sm text-brown-400 hover:text-brown-600 w-fit">
        <ArrowLeft className="w-4 h-4" /> Back
      </Link>
      <div>
        <h1 className="text-2xl font-semibold text-brown-700">Edit Project</h1>
        <p className="text-sm text-brown-400 mt-1">{project.name}</p>
      </div>
      <ProjectForm initial={project} onSubmit={handleSubmit} submitLabel="Update Project" />
    </div>
  );
}
