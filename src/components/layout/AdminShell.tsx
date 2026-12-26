'use client';

import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { AUTH_ME_QUERY_KEY, useLogout, useMe } from '@/hooks/api/useAuth';
import { ApiError } from '@/lib/api-client';
import { authService } from '@/services/auth.service';
import { AuthUser } from '@/types/auth';

interface AdminShellProps {
  title: string;
  initialUser?: AuthUser;
  children: React.ReactNode;
}

export function AdminShell({ title, initialUser, children }: AdminShellProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const redirectingRef = useRef(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { data: user, isLoading, isError, error } = useMe(initialUser);
  const logoutMutation = useLogout();

  useEffect(() => {
    const isUnauthorized = error instanceof ApiError && error.statusCode === 401;

    if (!isLoading && isError && isUnauthorized && !redirectingRef.current) {
      redirectingRef.current = true;
      // Clear stale cookie & cached error before redirecting to /login to prevent redirect loops
      authService
        .logout()
        .catch(() => undefined)
        .finally(() => {
          queryClient.removeQueries({ queryKey: AUTH_ME_QUERY_KEY });
          router.replace('/login');
          router.refresh();
        });
    }
  }, [isLoading, isError, error, queryClient, router]);

  const handleLogout = async () => {
    redirectingRef.current = true;
    try {
      await logoutMutation.mutateAsync();
    } catch {
      // Proceed to login even if server logout fails
    } finally {
      router.replace('/login');
      router.refresh();
    }
  };

  if (isLoading && !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas">
        <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-5 py-3 shadow-sm">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-accent" />
          <p className="text-sm font-medium text-ink-secondary">Memuat Apotek Sarasehat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-canvas">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          title={title}
          user={user}
          onMenuClick={() => setSidebarOpen(true)}
          onLogout={handleLogout}
          isLoggingOut={logoutMutation.isPending}
        />
        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
