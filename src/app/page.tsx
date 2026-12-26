import { redirect } from 'next/navigation';
import { getServerSession } from '@/lib/server-auth';

export default async function RootPage() {
  const user = await getServerSession();

  if (user) {
    redirect('/dashboard');
  }

  redirect('/login');
}
