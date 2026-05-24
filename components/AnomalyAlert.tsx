'use client';

import { AlertCircle, TrendingDown, TrendingUp } from 'lucide-react';

interface AnomalyAlertProps {
  title: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  metric: string;
  value: string;
  timestamp: string;
}

export function AnomalyAlert({
  title,
  description,
  severity,
  metric,
  value,
  timestamp,
}: AnomalyAlertProps) {
  const severityColor =
    severity === 'high'
      ? 'bg-red-500/10 border-red-500/50 text-red-700'
      : severity === 'medium'
        ? 'bg-yellow-500/10 border-yellow-500/50 text-yellow-700'
        : 'bg-blue-500/10 border-blue-500/50 text-blue-700';

  const severityBg =
    severity === 'high'
      ? 'bg-red-500'
      : severity === 'medium'
        ? 'bg-yellow-500'
        : 'bg-blue-500';

  return (
    <div className={`rounded-lg border p-4 ${severityColor}`}>
      <div className="flex items-start gap-3">
        <div className={`rounded-full ${severityBg} p-2 text-white`}>
          <AlertCircle className="h-4 w-4" />
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="font-semibold">{title}</h4>
              <p className="mt-1 text-sm opacity-90">{description}</p>
            </div>
            {severity === 'high' ? (
              <TrendingDown className="h-5 w-5 flex-shrink-0" />
            ) : (
              <TrendingUp className="h-5 w-5 flex-shrink-0" />
            )}
          </div>
          <div className="mt-3 flex items-center justify-between text-xs opacity-75">
            <span>
              {metric}: <span className="font-semibold">{value}</span>
            </span>
            <span>{timestamp}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
