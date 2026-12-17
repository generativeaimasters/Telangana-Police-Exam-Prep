import type { Attempt, Question, QuizResult, Responses, SubjectId } from "./types";

export const MOCK_PER_SUBJECT = 5;
export const MOCK_MINUTES = 30;

/** Fisher-Yates shuffle that returns a new array. `random` must return [0, 1). */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Picks up to `perSubject` random questions from each subject, keeping the
 * subjects in the order they first appear in the bank.
 */
export function buildMockTest(
  bank: readonly Question[],
  perSubject: number = MOCK_PER_SUBJECT,
  random: () => number = Math.random,
): Question[] {
  const groups = new Map<SubjectId, Question[]>();
  for (const question of bank) {
    const group = groups.get(question.subject) ?? [];
    group.push(question);
    groups.set(question.subject, group);
  }
  return [...groups.values()].flatMap((group) => shuffle(group, random).slice(0, perSubject));
}

export function toPercent(correct: number, total: number): number {
  return total === 0 ? 0 : Math.round((correct / total) * 100);
}

export function scoreQuiz(questions: readonly Question[], responses: Responses): QuizResult {
  const result: QuizResult = {
    correct: 0,
    wrong: 0,
    skipped: 0,
    total: questions.length,
    percent: 0,
    bySubject: {},
  };

  for (const question of questions) {
    const subject = (result.bySubject[question.subject] ??= { correct: 0, total: 0 });
    subject.total += 1;

    const chosen = responses[question.id];
    if (chosen === undefined) {
      result.skipped += 1;
    } else if (chosen === question.answer) {
      result.correct += 1;
      subject.correct += 1;
    } else {
      result.wrong += 1;
    }
  }

  result.percent = toPercent(result.correct, result.total);
  return result;
}

/** Formats whole seconds as m:ss, or h:mm:ss from one hour up. */
export function formatClock(totalSeconds: number): string {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = String(seconds % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}

export interface ProgressSummary {
  attempts: number;
  averagePercent: number | null;
  bestMockPercent: number | null;
  bestBySubject: Partial<Record<SubjectId, number>>;
}

export function summarizeAttempts(attempts: readonly Attempt[]): ProgressSummary {
  const bestBySubject: Partial<Record<SubjectId, number>> = {};
  let bestMock: number | null = null;
  let percentTotal = 0;

  for (const attempt of attempts) {
    percentTotal += attempt.percent;
    if (attempt.mode === "mock") {
      bestMock = Math.max(bestMock ?? 0, attempt.percent);
    } else if (attempt.subjectId) {
      bestBySubject[attempt.subjectId] = Math.max(
        bestBySubject[attempt.subjectId] ?? 0,
        attempt.percent,
      );
    }
  }

  return {
    attempts: attempts.length,
    averagePercent: attempts.length ? Math.round(percentTotal / attempts.length) : null,
    bestMockPercent: bestMock,
    bestBySubject,
  };
}
