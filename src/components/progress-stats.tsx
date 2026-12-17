"use client";

import { useAttempts } from "@/lib/progress-store";
import { summarizeAttempts } from "@/lib/quiz";

export function ProgressStats() {
  const summary = summarizeAttempts(useAttempts());

  const stats = [
    { label: "Tests taken", value: String(summary.attempts) },
    {
      label: "Average score",
      value: summary.averagePercent === null ? "–" : `${summary.averagePercent}%`,
    },
    {
      label: "Best mock test",
      value: summary.bestMockPercent === null ? "–" : `${summary.bestMockPercent}%`,
    },
  ];

  return (
    <dl className="grid grid-cols-3 gap-3">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-xl border border-line bg-card p-4">
          <dt className="text-xs font-medium uppercase tracking-wide text-ink-soft">{stat.label}</dt>
          <dd className="mt-1 text-2xl font-semibold tabular-nums">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
