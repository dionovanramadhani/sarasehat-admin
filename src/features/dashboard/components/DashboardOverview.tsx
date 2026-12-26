'use client';

import {
  Activity,
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  Clock,
  Package,
  Receipt,
  RefreshCw,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { AdminShell } from '@/components/layout/AdminShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useHealth } from '@/hooks/api/useHealth';
import { AuthUser } from '@/types/auth';

const upcomingModules = [
  {
    title: 'Produk & Satuan',
    description: 'Konversi multi-satuan, lokasi rak, harga bertingkat & batch/ED.',
    icon: Package,
    tone: 'bg-brand-primary-soft text-brand-primary',
  },
  {
    title: 'Faktur Pembelian',
    description: 'Faktur supplier PKP / Non-PKP, perhitungan PPN & hutang.',
    icon: Receipt,
    tone: 'bg-brand-accent-soft text-brand-accent-hover',
  },
  {
    title: 'Pelanggan & Dokter',
    description: 'Saldo pelanggan, dokter resep & import Excel/CSV dari GPOS.',
    icon: Users,
    tone: 'bg-brand-primary-soft text-brand-primary',
  },
  {
    title: 'Penjualan & Kartu Stok',
    description: 'Riwayat POS, pembatalan (void) & audit mutasi stok FEFO.',
    icon: Activity,
    tone: 'bg-status-warning-soft text-status-warning',
  },
];

interface DashboardOverviewProps {
  initialUser?: AuthUser;
}

export function DashboardOverview({ initialUser }: DashboardOverviewProps) {
  const { data: health, isError, isFetching, refetch } = useHealth();

  return (
    <AdminShell title="Dashboard" initialUser={initialUser}>
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-primary to-[#254A80] p-6 text-white shadow-sm">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-brand-accent/25 blur-2xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-[#A7F3E5]">
                GL25047 · Sarasehat
              </span>
              <span className="text-xs text-white/75">
                {health?.timezone ?? 'Asia/Jakarta'}
              </span>
            </div>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              Ringkasan Operasional Apotek
            </h2>
            <p className="max-w-xl text-sm text-white/80">
              Pantau hutang supplier, piutang pelanggan, obat mendekati kedaluwarsa, dan aktivitas
              POS harian dalam satu tampilan.
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => refetch()}
            disabled={isFetching}
            className="border-white/25 bg-white/10 text-white hover:bg-white/20"
          >
            <RefreshCw className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} />
            {isError ? 'Coba Lagi' : 'Muat Ulang Data'}
          </Button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Hutang"
          value="Rp 0"
          hint="Faktur pembelian supplier yang belum lunas"
          icon={ArrowUpRight}
          tone="danger"
        />
        <StatCard
          label="Total Piutang"
          value="Rp 0"
          hint="Transaksi pelanggan yang belum lunas"
          icon={ArrowDownLeft}
          tone="primary"
        />
        <StatCard
          label="Mendekati ED (180 Hari)"
          value="0 Item"
          hint="Batch kedaluwarsa dalam 180 hari ke depan"
          icon={AlertTriangle}
          tone="warning"
        />
        <StatCard
          label="Penjualan Hari Ini"
          value="Rp 0"
          hint="Transaksi POS tercatat hari ini (WIB)"
          icon={ShoppingBag}
          tone="accent"
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-5">
        <Card className="flex flex-col justify-between lg:col-span-3">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div>
              <h3 className="text-base font-semibold text-ink-primary">
                Ringkasan Transaksi Penjualan Terakhir
              </h3>
              <p className="text-xs text-ink-muted">Daftar transaksi POS terbaru</p>
            </div>
            <StatusBadge label="Siap Pakai" variant="success" />
          </div>
          <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
            <div className="mb-3 rounded-2xl bg-brand-primary-soft p-4 text-brand-primary">
              <Clock className="h-7 w-7" />
            </div>
            <p className="text-sm font-semibold text-ink-primary">Belum ada transaksi penjualan</p>
            <p className="mt-1 max-w-xs text-xs text-ink-secondary">
              Setelah modul penjualan POS terhubung, ringkasan faktur beserta DPP dan PPN akan
              tampil otomatis di sini.
            </p>
          </div>
        </Card>

        <div className="space-y-6 lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-base font-semibold text-ink-primary">
                Tagihan Per Supplier
              </h3>
              <StatusBadge label="Belum Lunas" variant="neutral" />
            </div>
            <div className="py-8 text-center">
              <p className="text-sm font-medium text-ink-secondary">
                Tidak ada tagihan supplier tertunggak
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Faktur PKP & Non-PKP akan diringkas di sini.
              </p>
            </div>
          </Card>

          <Card className="space-y-3">
            <h3 className="text-sm font-semibold text-ink-primary">Modul Berikutnya</h3>
            <div className="space-y-2.5">
              {upcomingModules.map((mod) => {
                const Icon = mod.icon;
                return (
                  <div
                    key={mod.title}
                    className="flex items-center gap-3 rounded-xl border border-border bg-canvas/60 p-3"
                  >
                    <div className={`rounded-lg p-2 ${mod.tone}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-ink-primary">{mod.title}</p>
                      <p className="truncate text-[11px] text-ink-secondary">{mod.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </section>
    </AdminShell>
  );
}
