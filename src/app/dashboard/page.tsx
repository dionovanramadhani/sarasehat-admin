import { redirect } from 'next/navigation';
import { DashboardOverview } from '@/features/dashboard/components/DashboardOverview';
import { getServerSession } from '@/lib/server-auth';

export default async function DashboardPage() {
  const user = await getServerSession();

  if (!user) {
    redirect('/login');
  }

  return (
    <>
      <DashboardOverview initialUser={user} />
    </>
  );
}
