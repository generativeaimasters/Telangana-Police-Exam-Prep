"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { clearAttempts, useAttempts } from "@/lib/progress-store";
import { formatClock, summarizeAttempts } from "@/lib/quiz";
import { getSubject, SUBJECTS } from "@/lib/subjects";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
});

export function ProgressHistory() {
  const attempts = useAttempts();
  const summary = summarizeAttempts(attempts);
  const [confirmClear, setConfirmClear] = useState(false);

  // Reset the confirmation when this page is hidden by navigation.
  useLayoutEffect(() => () => setConfirmClear(false), []);

  if (attempts.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-card p-8 text-center">
        <p className="text-lg font-semibold">No attempts yet</p>
        <p className="mt-1 text-ink-soft">
          Finish a practice set or a mock test and your scores will show up here.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link href="/mock-test" className="btn-primary">
            Take a mock test
          </Link>
          <Link href="/#subjects" className="btn-secondary">
            Practise a subject
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-line bg-card p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Best score by subject</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {SUBJECTS.map((subject) => {
            const best = summary.bestBySubject[subject.id];
            return (
              <li key={subject.id}>
                <div className="flex justify-between text-sm">
                  <Link href={`/practice/${subject.id}`} className="font-medium underline-offset-4 hover:underline">
                    {subject.name}
                  </Link>
                  <span className="tabular-nums text-ink-soft">
                    {best === undefined ? "Not tried" : `${best}%`}
                  </span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
                  <div className="h-full rounded-full bg-khaki" style={{ width: `${best ?? 0}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="rounded-2xl border border-line bg-card p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Recent attempts</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-ink-soft">
              <tr>
                <th scope="col" className="pb-2 font-medium">Test</th>
                <th scope="col" className="pb-2 font-medium">Score</th>
                <th scope="col" className="pb-2 font-medium">Time</th>
                <th scope="col" className="pb-2 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {attempts.map((attempt) => (
                <tr key={attempt.id} className="border-t border-line">
                  <td className="py-2.5 font-medium">
                    {attempt.mode === "mock"
                      ? "Mock test"
                      : (getSubject(attempt.subjectId ?? "")?.name ?? "Practice")}
                  </td>
                  <td className="py-2.5 tabular-nums">
                    {attempt.correct}/{attempt.total}{" "}
                    <span className="text-ink-soft">({attempt.percent}%)</span>
                  </td>
                  <td className="py-2.5 tabular-nums">{formatClock(attempt.durationSec)}</td>
                  <td className="py-2.5 text-ink-soft">{dateFormat.format(attempt.finishedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        {confirmClear ? (
          <>
            <p className="text-sm font-medium" role="alert">
              Delete all {attempts.length} saved attempts from this browser?
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                clearAttempts();
                setConfirmClear(false);
              }}
            >
              Yes, clear history
            </button>
            <button type="button" className="btn-secondary" onClick={() => setConfirmClear(false)}>
              Cancel
            </button>
          </>
        ) : (
          <button type="button" className="btn-secondary" onClick={() => setConfirmClear(true)}>
            Clear history
          </button>
        )}
      </div>
    </div>
  );
}
