'use client';

import { AlertCircle, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { TextField } from '@/components/ui/TextField';
import { useLogin } from '@/hooks/api/useAuth';

export function LoginForm() {
  const router = useRouter();
  const loginMutation = useLogin();
  const appEnv = process.env.NEXT_PUBLIC_APP_ENV || 'development';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!username.trim() || !password) {
      setErrorMessage('Username dan password wajib diisi.');
      return;
    }

    try {
      await loginMutation.mutateAsync({ username: username.trim(), password });
      router.replace('/dashboard');
      router.refresh();
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'Username atau password salah. Silakan coba lagi.';
      setErrorMessage(
        message.toLowerCase().includes('invalid username or password')
          ? 'Username atau password salah. Silakan periksa kembali.'
          : message,
      );
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas p-4 sm:p-6">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-surface shadow-lg lg:grid-cols-12">
        <div className="hidden items-center justify-center border-r border-border bg-surface p-10 lg:col-span-5 lg:flex">
          <img
            src="/logo-sarasehat.jpg"
            alt="Apotek Sarasehat"
            className="h-auto w-full max-w-[260px] object-contain"
          />
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
          <div className="mb-8 space-y-3">
            <div className="flex items-center justify-between">
              <div className="lg:hidden">
                <img
                  src="/logo-sarasehat.jpg"
                  alt="Apotek Sarasehat"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div className="hidden items-center gap-2 text-xs font-medium text-ink-muted lg:flex">
                <ShieldCheck className="h-4 w-4 text-brand-accent" />
                Akses Terproteksi
              </div>
              <StatusBadge
                label={appEnv.toUpperCase()}
                variant={appEnv === 'production' ? 'primary' : 'warning'}
              />
            </div>

            <div className="pt-1">
              <h1 className="text-2xl font-bold tracking-tight text-ink-primary">Selamat datang</h1>
              <p className="mt-1 text-sm text-ink-secondary">
                Masuk dengan akun Apotek Sarasehat Anda untuk melanjutkan.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <TextField
              id="username"
              label="Username atau Email"
              type="text"
              autoComplete="username"
              placeholder="sarasehat-admin"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              required
            />
            <TextField
              id="password"
              label="Password"
              type="password"
              autoComplete="current-password"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              required
            />

            {errorMessage ? (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-lg border border-status-danger/25 bg-status-danger-soft px-3.5 py-2.5 text-xs font-medium text-status-danger"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            ) : null}

            <Button
              type="submit"
              variant="primary"
              className="mt-2 w-full py-2.5 text-sm font-semibold shadow-sm"
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending ? 'Memproses...' : 'Masuk'}
            </Button>
          </form>

          <p className="mt-8 text-center text-xs text-ink-muted">
            Apotek Sarasehat · Sistem Operasional Internal
          </p>
        </div>
      </div>
    </main>
  );
}
