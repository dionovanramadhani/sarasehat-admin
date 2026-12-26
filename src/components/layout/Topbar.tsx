'use client';

import { LogOut, Menu } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useHealth } from '@/hooks/api/useHealth';
import { AuthUser } from '@/types/auth';

interface TopbarProps {
  title: string;
  user: AuthUser | null | undefined;
  onMenuClick: () => void;
  onLogout: () => void;
  isLoggingOut: boolean;
}

export function Topbar({ title, user, onMenuClick, onLogout, isLoggingOut }: TopbarProps) {
  const { data: health, isError } = useHealth();
  const initials =
    user?.fullName
      ?.split(' ')
      .map((part) => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'AS';

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-surface/90 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-ink-secondary hover:bg-canvas lg:hidden"
          aria-label="Buka navigasi"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-ink-primary">{title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-full border border-border bg-canvas px-3 py-1 text-xs font-medium text-ink-secondary sm:flex">
          <span
            className={`h-2 w-2 rounded-full ${
              isError
                ? 'bg-status-danger'
                : health?.database === 'up'
                  ? 'bg-brand-accent'
                  : 'bg-status-warning'
            }`}
          />
          {isError ? 'API Terputus' : health?.database === 'up' ? 'API Online' : 'Menghubungkan...'}
        </div>

        {user ? (
          <div className="flex items-center gap-3 border-l border-border pl-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-white">
              {initials}
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold leading-tight text-ink-primary">{user.fullName}</p>
              <StatusBadge label={user.role} variant="success" />
            </div>
            <Button
              variant="outline"
              onClick={onLogout}
              disabled={isLoggingOut}
              className="px-3 py-1.5 text-xs"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </Button>
          </div>
        ) : null}
      </div>
    </header>
  );
}
