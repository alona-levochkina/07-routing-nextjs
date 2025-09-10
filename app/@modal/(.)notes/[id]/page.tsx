'use client';

import { useRouter } from 'next/navigation';
import Modal from '@/components/Modal/Modal'; 
import { NotePreview } from './NotePreview.client';
import { use } from 'react';

interface NoteModalProps {
  params: Promise <{
    id: string;
  }>;
}

export default function NoteModal({ params }: NoteModalProps) {
  const router = useRouter();

  const resParams = use(params);

    const handleClose = () => {
    router.back();
  };

  return (
    <Modal onClose={handleClose}>
      <NotePreview noteId={resParams.id} />
    </Modal>
  );
}