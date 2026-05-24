'use client';

import React from 'react';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function ChartCard({ title, subtitle, children }: ChartCardProps) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-[var(--foreground)]">{title}</h3>
        {subtitle && (
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">{subtitle}</p>
        )}
      </div>
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
}
