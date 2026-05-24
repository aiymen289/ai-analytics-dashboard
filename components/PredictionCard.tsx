'use client';

import { Zap } from 'lucide-react';

interface PredictionCardProps {
  title: string;
  prediction: string;
  confidence: number;
  timeframe: string;
  details: string;
}

export function PredictionCard({
  title,
  prediction,
  confidence,
  timeframe,
  details,
}: PredictionCardProps) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="flex items-center gap-2 text-lg font-semibold text-[var(--foreground)]">
            <Zap className="h-5 w-5 text-[var(--accent)]" />
            {title}
          </h4>
        </div>
        <div className="rounded-full bg-[var(--accent)]/10 px-3 py-1">
          <span className="text-sm font-semibold text-[var(--accent)]">{confidence}%</span>
        </div>
      </div>
      <div className="mt-4 space-y-3">
        <div>
          <p className="text-sm text-[var(--muted-foreground)]">Prediction</p>
          <p className="mt-1 text-xl font-bold text-[var(--accent)]">{prediction}</p>
        </div>
        <div>
          <p className="text-sm text-[var(--muted-foreground)]">Timeframe</p>
          <p className="mt-1 text-sm font-medium text-[var(--foreground)]">{timeframe}</p>
        </div>
        <div>
          <p className="text-sm text-[var(--muted-foreground)]">Details</p>
          <p className="mt-1 text-sm text-[var(--foreground)]">{details}</p>
        </div>
      </div>
      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[var(--muted)]">
        <div
          className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent)]/50"
          style={{ width: `${confidence}%` }}
        />
      </div>
    </div>
  );
}
