'use client';

import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useHealth } from '@/hooks/api/useHealth';

export function ApiStatusCard() {
  const { data, isLoading, isError, error, refetch, isFetching } = useHealth();

  return (
    <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-ink-primary">Backend API Connection</h2>
          {isLoading ? (
            <StatusBadge label="Checking..." variant="neutral" />
          ) : isError ? (
            <StatusBadge label="Offline" variant="danger" />
          ) : data?.database === 'up' ? (
            <StatusBadge label="ONLINE" variant="success" />
          ) : (
            <StatusBadge label="DB Down" variant="warning" />
          )}
        </div>
        <p className="text-xs text-ink-secondary">
          {isError
            ? (error as Error).message
            : data
              ? `Service: ${data.service} · Env: ${data.environment} · TZ: ${data.timezone}`
              : 'Connecting to sarasehat-api...'}
        </p>
      </div>
      <Button variant="outline" onClick={() => refetch()} disabled={isFetching}>
        <RefreshCw className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} />
        Refresh
      </Button>
    </Card>
  );
}
