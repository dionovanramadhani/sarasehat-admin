import { redirect } from 'next/navigation';
import { LoginForm } from '@/features/auth/components/LoginForm';
import { getServerSession } from '@/lib/server-auth';

export default async function LoginPage() {
  const user = await getServerSession();

  if (user) {
    redirect('/dashboard');
  }

  return (
    <>
      <LoginForm />
    </>
  );
}
