import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/Card';

interface StatCardProps {
  label: string;
  value: string;
  hint: string;
  icon: LucideIcon;
  tone?: 'primary' | 'accent' | 'warning' | 'danger';
}

const toneClasses = {
  primary: 'bg-brand-primary-soft text-brand-primary',
  accent: 'bg-brand-accent-soft text-brand-accent-hover',
  warning: 'bg-status-warning-soft text-status-warning',
  danger: 'bg-status-danger-soft text-status-danger',
};

export function StatCard({ label, value, hint, icon: Icon, tone = 'primary' }: StatCardProps) {
  return (
    <Card className="group transition-all hover:border-brand-primary/30 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">{label}</p>
          <p className="text-2xl font-bold tracking-tight text-ink-primary">{value}</p>
        </div>
        <div className={`rounded-xl p-2.5 transition-transform group-hover:scale-105 ${toneClasses[tone]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-3 text-xs text-ink-secondary">{hint}</p>
    </Card>
  );
}
