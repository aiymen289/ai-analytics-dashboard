'use client';

import { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    isPositive: boolean;
  };
  icon?: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
}

export function KPICard({ title, value, change, icon: Icon, trend = 'neutral' }: KPICardProps) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[var(--muted-foreground)]">{title}</p>
          <div className="mt-2 flex items-baseline gap-2">
            <p className="text-3xl font-bold text-[var(--foreground)]">{value}</p>
            {change && (
              <span
                className={`text-sm font-semibold ${
                  change.isPositive ? 'text-green-500' : 'text-red-500'
                }`}
              >
                {change.isPositive ? '+' : '-'}{Math.abs(change.value)}%
              </span>
            )}
          </div>
        </div>
        {Icon && (
          <Icon className="h-8 w-8 text-[var(--accent)]" strokeWidth={1.5} />
        )}
      </div>
      {trend && trend !== 'neutral' && (
        <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[var(--muted)]">
          <div
            className={`h-full ${
              trend === 'up' ? 'bg-green-500 w-3/4' : 'bg-red-500 w-1/4'
            }`}
          />
        </div>
      )}
    </div>
  );
}
