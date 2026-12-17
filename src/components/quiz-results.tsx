"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { formatClock, toPercent } from "@/lib/quiz";
import { SUBJECTS } from "@/lib/subjects";
import type { Question, QuizMode, QuizResult, Responses } from "@/lib/types";

interface QuizResultsProps {
  mode: QuizMode;
  questions: Question[];
  responses: Responses;
  result: QuizResult;
  durationSec: number;
  timedOut: boolean;
  saved: boolean;
  onRetry: () => void;
}

function verdict(percent: number): string {
  if (percent >= 80) return "Excellent work. Keep this pace going.";
  if (percent >= 60) return "Good attempt. Review the misses below and try again.";
  if (percent >= 40) return "You're getting there. Revise the explanations and retake.";
  return "Keep practising. Read every explanation below before your next attempt.";
}

export function QuizResults({
  mode,
  questions,
  responses,
  result,
  durationSec,
  timedOut,
  saved,
  onRetry,
}: QuizResultsProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const stats = [
    { label: "Correct", value: result.correct, tone: "text-ok" },
    { label: "Wrong", value: result.wrong, tone: "text-bad" },
    { label: "Skipped", value: result.skipped, tone: "text-ink-soft" },
    { label: "Time taken", value: formatClock(durationSec), tone: "text-ink" },
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-line bg-card p-6 shadow-sm sm:p-8">
        <h2 ref={headingRef} tabIndex={-1} className="text-sm font-semibold uppercase tracking-wide text-ink-soft outline-none">
          Your score
        </h2>
        <p className="mt-2 flex items-baseline gap-3">
          <span className="text-5xl font-bold tabular-nums">
            {result.correct}
            <span className="text-2xl text-ink-soft">/{result.total}</span>
          </span>
          <span className="rounded-full bg-khaki-soft px-3 py-1 text-lg font-semibold tabular-nums">
            {result.percent}%
          </span>
        </p>
        <p className="mt-3 text-ink-soft">{verdict(result.percent)}</p>

        {timedOut && (
          <p className="mt-3 rounded-lg bg-bad-soft px-3 py-2 text-sm font-medium text-bad">
            Time ran out, so your test was submitted automatically.
          </p>
        )}
        {!saved && (
          <p className="mt-3 rounded-lg bg-khaki-soft px-3 py-2 text-sm">
            This browser blocked local storage, so this attempt was not added to your progress.
          </p>
        )}

        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl bg-paper p-3">
              <dt className="text-xs font-medium uppercase tracking-wide text-ink-soft">{stat.label}</dt>
              <dd className={`mt-1 text-2xl font-semibold tabular-nums ${stat.tone}`}>{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={onRetry} className="btn-primary">
            {mode === "mock" ? "Take another mock test" : "Practise again"}
          </button>
          <Link href="/progress" className="btn-secondary">
            View progress
          </Link>
          <Link href="/#subjects" className="btn-secondary">
            All subjects
          </Link>
        </div>
      </section>

      {mode === "mock" && (
        <section className="rounded-2xl border border-line bg-card p-6 shadow-sm sm:p-8">
          <h2 className="text-lg font-semibold">Subject-wise score</h2>
          <ul className="mt-4 space-y-3">
            {SUBJECTS.flatMap((subject) => {
              const score = result.bySubject[subject.id];
              if (!score) return [];
              const percent = toPercent(score.correct, score.total);
              return (
                <li key={subject.id}>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{subject.name}</span>
                    <span className="tabular-nums text-ink-soft">
                      {score.correct}/{score.total}
                    </span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
                    <div className="h-full rounded-full bg-ink" style={{ width: `${percent}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="rounded-2xl border border-line bg-card p-6 shadow-sm sm:p-8">
        <h2 className="text-lg font-semibold">Review answers</h2>
        <ol className="mt-4 space-y-3">
          {questions.map((question, i) => {
            const chosen = responses[question.id];
            const status =
              chosen === undefined ? "skipped" : chosen === question.answer ? "correct" : "wrong";
            return (
              <li key={question.id}>
                <details
                  open={status !== "correct"}
                  className="group rounded-xl border border-line bg-paper/60 p-4"
                >
                  <summary className="flex cursor-pointer list-none items-start gap-3">
                    <span
                      className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${
                        status === "correct"
                          ? "bg-ok-soft text-ok"
                          : status === "wrong"
                            ? "bg-bad-soft text-bad"
                            : "bg-line text-ink-soft"
                      }`}
                    >
                      {status === "correct" ? "Correct" : status === "wrong" ? "Wrong" : "Skipped"}
                    </span>
                    <span className="font-medium">
                      {i + 1}. {question.text}
                    </span>
                  </summary>
                  <div className="mt-3 space-y-1 pl-1 text-sm">
                    {status === "wrong" && (
                      <p>
                        <span className="text-ink-soft">Your answer: </span>
                        <span className="font-medium text-bad">{chosen}</span>
                      </p>
                    )}
                    <p>
                      <span className="text-ink-soft">Correct answer: </span>
                      <span className="font-medium text-ok">{question.answer}</span>
                    </p>
                    <p className="pt-1 text-ink-soft">{question.explanation}</p>
                  </div>
                </details>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
