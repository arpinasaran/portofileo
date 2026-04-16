'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getCompetition, updateCompetition } from '@/lib/storage';
import { Competition } from '@/lib/types';
import CompetitionForm from '@/components/CompetitionForm';
import { ArrowLeft } from 'lucide-react';

type FormData = Omit<Competition, 'id' | 'createdAt' | 'updatedAt'>;

export default function EditCompetitionPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [competition, setCompetition] = useState<Competition | null>(null);

  useEffect(() => {
    const c = getCompetition(id);
    if (!c) { router.replace('/competitions'); return; }
    setCompetition(c);
  }, [id, router]);

  if (!competition) return null;

  function handleSubmit(data: FormData) {
    updateCompetition(id, data);
    router.push(`/competitions/${id}`);
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href={`/competitions/${id}`} className="flex items-center gap-1.5 text-sm text-brown-400 hover:text-brown-600 w-fit">
        <ArrowLeft className="w-4 h-4" /> Back
      </Link>
      <div>
        <h1 className="text-2xl font-semibold text-brown-700">Edit Competition</h1>
        <p className="text-sm text-brown-400 mt-1">{competition.name}</p>
      </div>
      <CompetitionForm initial={competition} onSubmit={handleSubmit} submitLabel="Update Competition" />
    </div>
  );
}
