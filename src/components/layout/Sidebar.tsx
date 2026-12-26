'use client';

import {
  Activity,
  Boxes,
  FileSpreadsheet,
  LayoutDashboard,
  Package,
  Receipt,
  Settings,
  ShieldCheck,
  Stethoscope,
  Truck,
  Users,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { StatusBadge } from '@/components/ui/StatusBadge';

interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  enabled?: boolean;
}

const navSections: { title: string; items: NavItem[] }[] = [
  {
    title: 'Ringkasan',
    items: [{ label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, enabled: true }],
  },
  {
    title: 'Operasional',
    items: [
      { label: 'Riwayat Penjualan', href: '/sales', icon: Activity },
      { label: 'Faktur Pembelian', href: '/purchases', icon: Receipt },
      { label: 'Stok & Kedaluwarsa', href: '/inventory', icon: Boxes },
    ],
  },
  {
    title: 'Data Master',
    items: [
      { label: 'Produk & Satuan', href: '/products', icon: Package },
      { label: 'Pelanggan', href: '/customers', icon: Users },
      { label: 'Dokter', href: '/doctors', icon: Stethoscope },
      { label: 'Supplier', href: '/suppliers', icon: Truck },
    ],
  },
  {
    title: 'Sistem',
    items: [
      { label: 'Import GPOS', href: '/imports', icon: FileSpreadsheet },
      { label: 'Pengguna & Role', href: '/users', icon: ShieldCheck },
      { label: 'Pengaturan', href: '/settings', icon: Settings },
    ],
  },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const appEnv = process.env.NEXT_PUBLIC_APP_ENV || 'development';

  return (
    <>
      {open ? (
        <div
          className="fixed inset-0 z-30 bg-ink-primary/40 backdrop-blur-[1px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-screen w-64 shrink-0 flex-col border-r border-border bg-surface transition-transform duration-200 lg:sticky lg:top-0 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-5">
          <BrandLogo subtitle="Panel Admin" />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-ink-secondary hover:bg-canvas lg:hidden"
            aria-label="Tutup navigasi"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="min-h-0 flex-1 space-y-6 overflow-y-auto px-3 py-5">
          {navSections.map((section) => (
            <div key={section.title} className="space-y-1">
              <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                {section.title}
              </p>
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                if (!item.enabled) {
                  return (
                    <div
                      key={item.label}
                      className="flex cursor-not-allowed items-center justify-between rounded-lg px-3 py-2 text-sm text-ink-muted"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </span>
                      <span className="rounded bg-canvas px-1.5 py-0.5 text-[10px] font-medium text-ink-muted">
                        Segera
                      </span>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={onClose}
                    className={`relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-brand-primary-soft text-brand-primary'
                        : 'text-ink-secondary hover:bg-canvas hover:text-ink-primary'
                    }`}
                  >
                    {isActive ? (
                      <span
                        className="absolute inset-y-1.5 left-0 w-1 rounded-r-full bg-brand-accent"
                        aria-hidden="true"
                      />
                    ) : null}
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="shrink-0 border-t border-border p-4">
          <div className="flex items-center justify-between rounded-xl bg-canvas px-3 py-2.5">
            <div>
              <p className="text-[11px] font-medium text-ink-muted">Lingkungan</p>
              <p className="text-xs font-semibold text-ink-primary">GL25047 · Sarasehat</p>
            </div>
            <StatusBadge
              label={appEnv.toUpperCase()}
              variant={appEnv === 'production' ? 'primary' : 'warning'}
            />
          </div>
        </div>
      </aside>
    </>
  );
}
