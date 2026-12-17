"use client";

import { useEffect, useEffectEvent, useId, useRef, useState } from "react";
import { QuizResults } from "@/components/quiz-results";
import { saveAttempt } from "@/lib/progress-store";
import {
  buildMockTest,
  formatClock,
  MOCK_MINUTES,
  MOCK_PER_SUBJECT,
  scoreQuiz,
  shuffle,
} from "@/lib/quiz";
import type { Question, QuizMode, QuizResult, Responses, SubjectId } from "@/lib/types";

interface QuizProps {
  mode: QuizMode;
  pool: Question[];
  /** Required for practice mode. */
  subjectId?: SubjectId;
}

type Session =
  | { status: "intro" }
  | {
      status: "running";
      questions: Question[];
      startedAt: number;
      deadline: number | null;
    }
  | {
      status: "finished";
      questions: Question[];
      result: QuizResult;
      durationSec: number;
      timedOut: boolean;
      saved: boolean;
    };

const LETTERS = ["A", "B", "C", "D", "E", "F"];
const LOW_TIME_MS = 5 * 60_000;

export function Quiz({ mode, pool, subjectId }: QuizProps) {
  const uid = useId();
  const [session, setSession] = useState<Session>({ status: "intro" });
  const [responses, setResponses] = useState<Responses>({});
  const [index, setIndex] = useState(0);
  const [now, setNow] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const isMock = mode === "mock";
  const subjectCount = new Set(pool.map((q) => q.subject)).size;
  const plannedCount = isMock
    ? Math.min(pool.length, subjectCount * MOCK_PER_SUBJECT)
    : pool.length;

  function start() {
    const questions = isMock ? buildMockTest(pool) : shuffle(pool);
    const startedAt = Date.now();
    setResponses({});
    setIndex(0);
    setNow(startedAt);
    setConfirmSubmit(false);
    setSession({
      status: "running",
      questions,
      startedAt,
      deadline: isMock ? startedAt + MOCK_MINUTES * 60_000 : null,
    });
  }

  function finish(timedOut: boolean) {
    if (session.status !== "running") return;
    const finishedAt = Date.now();
    const endedAt = Math.min(finishedAt, session.deadline ?? finishedAt);
    const durationSec = Math.round((endedAt - session.startedAt) / 1000);
    const result = scoreQuiz(session.questions, responses);
    const saved = saveAttempt({
      id: `${finishedAt}-${Math.random().toString(36).slice(2, 8)}`,
      mode,
      subjectId: isMock ? null : (subjectId ?? null),
      correct: result.correct,
      total: result.total,
      percent: result.percent,
      durationSec,
      finishedAt,
    });
    setConfirmSubmit(false);
    setSession({
      status: "finished",
      questions: session.questions,
      result,
      durationSec,
      timedOut,
      saved,
    });
    window.scrollTo({ top: 0 });
  }

  const onTick = useEffectEvent(() => {
    if (session.status !== "running" || session.deadline === null) return;
    const current = Date.now();
    if (current >= session.deadline) {
      finish(true);
    } else {
      setNow(current);
    }
  });

  const deadline = session.status === "running" ? session.deadline : null;
  useEffect(() => {
    if (deadline === null) return;
    const timer = window.setInterval(onTick, 1000);
    return () => window.clearInterval(timer);
  }, [deadline]);

  // Move focus to the question heading so keyboard and screen reader users
  // start at the new question.
  useEffect(() => {
    if (session.status === "running") headingRef.current?.focus();
  }, [index, session.status]);

  if (session.status === "intro") {
    return <QuizIntro isMock={isMock} questionCount={plannedCount} subjectCount={subjectCount} onStart={start} />;
  }

  if (session.status === "finished") {
    return (
      <QuizResults
        mode={mode}
        questions={session.questions}
        responses={responses}
        result={session.result}
        durationSec={session.durationSec}
        timedOut={session.timedOut}
        saved={session.saved}
        onRetry={start}
      />
    );
  }

  const { questions } = session;
  const question = questions[index];
  const chosen = responses[question.id];
  const answeredCount = questions.filter((q) => responses[q.id] !== undefined).length;
  const unanswered = questions.length - answeredCount;
  const isLast = index === questions.length - 1;
  const locked = !isMock && chosen !== undefined;
  const remainingMs = session.deadline === null ? null : Math.max(0, session.deadline - now);

  function choose(option: string) {
    if (locked) return;
    setResponses((prev) => ({ ...prev, [question.id]: option }));
    setConfirmSubmit(false);
  }

  function goTo(next: number) {
    setIndex(Math.min(questions.length - 1, Math.max(0, next)));
  }

  function requestSubmit() {
    if (unanswered > 0 && !confirmSubmit) {
      setConfirmSubmit(true);
      return;
    }
    finish(false);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="text-sm font-semibold uppercase tracking-wide text-ink-soft outline-none"
        >
          Question {index + 1} of {questions.length}
        </h2>
        {remainingMs !== null && (
          <p
            role="timer"
            className={`rounded-full px-3 py-1 font-mono text-sm font-semibold tabular-nums ${
              remainingMs <= LOW_TIME_MS ? "bg-bad-soft text-bad" : "bg-khaki-soft text-ink"
            }`}
          >
            <span aria-hidden="true">⏱ </span>
            <span className="sr-only">Time left: </span>
            {formatClock(Math.ceil(remainingMs / 1000))}
          </p>
        )}
      </div>

      <div
        className="h-1.5 overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-label="Questions answered"
        aria-valuemin={0}
        aria-valuemax={questions.length}
        aria-valuenow={answeredCount}
      >
        <div
          className="h-full rounded-full bg-khaki transition-[width]"
          style={{ width: `${(answeredCount / questions.length) * 100}%` }}
        />
      </div>

      <fieldset className="rounded-2xl border border-line bg-card p-5 shadow-sm sm:p-7">
        <legend className="sr-only">{question.text}</legend>
        <p aria-hidden="true" className="text-lg font-semibold leading-snug sm:text-xl">
          {question.text}
        </p>
        <div className="mt-5 grid gap-3">
          {question.options.map((option, i) => (
            <OptionRow
              key={option}
              name={`${uid}-${question.id}`}
              letter={LETTERS[i]}
              option={option}
              checked={chosen === option}
              locked={locked}
              feedback={
                locked
                  ? option === question.answer
                    ? "correct"
                    : option === chosen
                      ? "wrong"
                      : "dim"
                  : null
              }
              onChoose={choose}
            />
          ))}
        </div>

        <div aria-live="polite">
          {locked && (
            <div
              className={`mt-5 rounded-xl p-4 text-sm leading-relaxed ${
                chosen === question.answer ? "bg-ok-soft" : "bg-bad-soft"
              }`}
            >
              <p className={`font-semibold ${chosen === question.answer ? "text-ok" : "text-bad"}`}>
                {chosen === question.answer
                  ? "Correct!"
                  : `Not quite. The answer is: ${question.answer}`}
              </p>
              <p className="mt-1 text-ink">{question.explanation}</p>
            </div>
          )}
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          className="btn-secondary"
        >
          ← Previous
        </button>
        <div className="flex flex-wrap gap-3">
          {isMock && (
            <button type="button" onClick={requestSubmit} className="btn-secondary">
              Submit test
            </button>
          )}
          {isLast ? (
            !isMock && (
              <button type="button" onClick={() => finish(false)} className="btn-primary">
                Finish practice
              </button>
            )
          ) : (
            <button type="button" onClick={() => goTo(index + 1)} className="btn-primary">
              {!isMock && chosen === undefined ? "Skip →" : "Next →"}
            </button>
          )}
        </div>
      </div>

      {confirmSubmit && (
        <div role="alert" className="rounded-xl border border-khaki bg-khaki-soft p-4 text-sm">
          <p className="font-semibold">
            You have {unanswered} unanswered {unanswered === 1 ? "question" : "questions"}.
          </p>
          <p className="mt-1 text-ink-soft">Unanswered questions score zero.</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button type="button" onClick={() => finish(false)} className="btn-primary">
              Submit anyway
            </button>
            <button type="button" onClick={() => setConfirmSubmit(false)} className="btn-secondary">
              Keep answering
            </button>
          </div>
        </div>
      )}

      {isMock && (
        <nav aria-label="Jump to question" className="rounded-2xl border border-line bg-card p-4">
          <p className="mb-3 text-sm text-ink-soft">
            {answeredCount} of {questions.length} answered
          </p>
          <ol className="grid grid-cols-6 gap-2 sm:grid-cols-10">
            {questions.map((q, i) => {
              const answered = responses[q.id] !== undefined;
              const current = i === index;
              return (
                <li key={q.id}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={current ? "step" : undefined}
                    aria-label={`Question ${i + 1}, ${answered ? "answered" : "not answered"}`}
                    className={`flex h-11 w-full items-center justify-center rounded-lg border text-sm font-semibold tabular-nums transition-colors ${
                      answered
                        ? "border-ink bg-ink text-white"
                        : "border-line bg-paper text-ink-soft hover:border-ink-soft"
                    } ${current ? "ring-2 ring-khaki ring-offset-2" : ""}`}
                  >
                    {i + 1}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      )}
    </div>
  );
}

interface OptionRowProps {
  name: string;
  letter: string;
  option: string;
  checked: boolean;
  locked: boolean;
  feedback: "correct" | "wrong" | "dim" | null;
  onChoose: (option: string) => void;
}

function OptionRow({ name, letter, option, checked, locked, feedback, onChoose }: OptionRowProps) {
  const tone =
    feedback === "correct"
      ? "border-ok bg-ok-soft"
      : feedback === "wrong"
        ? "border-bad bg-bad-soft"
        : feedback === "dim"
          ? "border-line opacity-60"
          : checked
            ? "border-ink bg-khaki-soft"
            : "border-line hover:border-ink-soft hover:bg-paper";

  return (
    <label
      className={`flex min-h-12 items-center gap-3 rounded-xl border-2 px-4 py-3 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-khaki-deep ${tone} ${
        locked ? "cursor-default" : "cursor-pointer"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={option}
        checked={checked}
        disabled={locked}
        onChange={() => onChoose(option)}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
          checked || feedback === "correct" ? "bg-ink text-white" : "bg-paper text-ink-soft"
        }`}
      >
        {letter}
      </span>
      <span className="leading-snug">{option}</span>
      {feedback === "correct" && <span className="ml-auto text-sm font-semibold text-ok">✓ Correct</span>}
      {feedback === "wrong" && <span className="ml-auto text-sm font-semibold text-bad">✗ Your answer</span>}
    </label>
  );
}

interface QuizIntroProps {
  isMock: boolean;
  questionCount: number;
  subjectCount: number;
  onStart: () => void;
}

function QuizIntro({ isMock, questionCount, subjectCount, onStart }: QuizIntroProps) {
  const rules = isMock
    ? [
        `${questionCount} questions, ${MOCK_PER_SUBJECT} from each of ${subjectCount} subjects`,
        `${MOCK_MINUTES} minutes. The test submits itself when time runs out.`,
        "Move between questions and change answers until you submit.",
        "Answers and explanations appear after you submit.",
      ]
    : [
        `${questionCount} questions in random order`,
        "No time limit",
        "See the answer and explanation right after you choose",
      ];

  return (
    <div className="rounded-2xl border border-line bg-card p-6 shadow-sm sm:p-8">
      <h2 className="text-xl font-semibold">Before you start</h2>
      <ul className="mt-4 space-y-2 text-ink-soft">
        {rules.map((rule) => (
          <li key={rule} className="flex gap-2">
            <span aria-hidden="true" className="text-khaki-deep">
              ●
            </span>
            {rule}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink-soft">
        Your scores are saved only in this browser. Nothing is sent to a server.
      </p>
      <button type="button" onClick={onStart} className="btn-primary mt-6">
        {isMock ? "Start mock test" : "Start practice"}
      </button>
    </div>
  );
}
