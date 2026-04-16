'use client';

import { useRouter } from 'next/navigation';
import { saveCompetition } from '@/lib/storage';
import { Competition } from '@/lib/types';
import CompetitionForm from '@/components/CompetitionForm';

type FormData = Omit<Competition, 'id' | 'createdAt' | 'updatedAt'>;

export default function NewCompetitionPage() {
  const router = useRouter();

  function handleSubmit(data: FormData) {
    saveCompetition(data);
    router.push('/competitions');
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-brown-700">New Competition</h1>
        <p className="text-sm text-brown-400 mt-1">Record a competition you participated in</p>
      </div>
      <CompetitionForm onSubmit={handleSubmit} submitLabel="Save Competition" />
    </div>
  );
}
