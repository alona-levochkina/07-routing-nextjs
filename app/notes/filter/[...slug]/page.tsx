import { fetchNotes } from '@/lib/api';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import NotesClient from './Notes.client';

type FilteredNotesPageProps = {
  params: Promise<{ slug: string[] }>;
}

export default async function FilteredNotesPage({ params }: FilteredNotesPageProps) {
  const queryClient = new QueryClient();

  const { slug } = await params;
  const category = slug[0] === 'All' ? undefined : slug[0];

  await queryClient.prefetchQuery({
    queryKey: ['notes', category, 1],
    queryFn: () => fetchNotes({ page: 1, tag: category }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
    <NotesClient tag={category} />
    </HydrationBoundary>
  );
}