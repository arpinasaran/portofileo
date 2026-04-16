'use client';

import { useRouter } from 'next/navigation';
import { saveProject } from '@/lib/storage';
import { Project } from '@/lib/types';
import ProjectForm from '@/components/ProjectForm';

type FormData = Omit<Project, 'id' | 'createdAt' | 'updatedAt'>;

export default function NewProjectPage() {
  const router = useRouter();

  function handleSubmit(data: FormData) {
    saveProject(data);
    router.push('/projects');
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-brown-700">New Project</h1>
        <p className="text-sm text-brown-400 mt-1">Add a new project to your portfolio</p>
      </div>
      <ProjectForm onSubmit={handleSubmit} submitLabel="Save Project" />
    </div>
  );
}
