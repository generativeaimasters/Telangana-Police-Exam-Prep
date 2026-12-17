import { describe, expect, it } from "vitest";
import { QUESTIONS } from "./questions";
import {
  buildMockTest,
  formatClock,
  scoreQuiz,
  shuffle,
  summarizeAttempts,
  toPercent,
} from "./quiz";
import type { Attempt, Question } from "./types";

function seeded(seed: number): () => number {
  // Small deterministic generator (mulberry32) for repeatable shuffles.
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const sample: Question[] = [
  { id: "a", subject: "science", text: "A", options: ["1", "2", "3", "4"], answer: "1", explanation: "x" },
  { id: "b", subject: "science", text: "B", options: ["1", "2", "3", "4"], answer: "2", explanation: "x" },
  { id: "c", subject: "english", text: "C", options: ["1", "2", "3", "4"], answer: "3", explanation: "x" },
  { id: "d", subject: "english", text: "D", options: ["1", "2", "3", "4"], answer: "4", explanation: "x" },
];

describe("shuffle", () => {
  it("keeps every item and does not mutate the input", () => {
    const input = [1, 2, 3, 4, 5, 6];
    const output = shuffle(input, seeded(1));
    expect(input).toEqual([1, 2, 3, 4, 5, 6]);
    expect([...output].sort()).toEqual(input);
  });
});

describe("buildMockTest", () => {
  it("takes the requested number from each subject without repeats", () => {
    const test = buildMockTest(QUESTIONS, 5, seeded(42));
    const subjects = new Set(QUESTIONS.map((q) => q.subject));
    expect(test).toHaveLength(subjects.size * 5);
    expect(new Set(test.map((q) => q.id)).size).toBe(test.length);
    for (const subject of subjects) {
      expect(test.filter((q) => q.subject === subject)).toHaveLength(5);
    }
  });

  it("uses every question a subject has when it has fewer than requested", () => {
    expect(buildMockTest(sample, 10, seeded(3))).toHaveLength(4);
  });
});

describe("scoreQuiz", () => {
  it("counts correct, wrong and skipped answers per subject", () => {
    const result = scoreQuiz(sample, { a: "1", b: "3", c: "3" });
    expect(result).toMatchObject({ correct: 2, wrong: 1, skipped: 1, total: 4, percent: 50 });
    expect(result.bySubject).toEqual({
      science: { correct: 1, total: 2 },
      english: { correct: 1, total: 2 },
    });
  });

  it("handles an empty quiz", () => {
    expect(scoreQuiz([], {})).toMatchObject({ total: 0, percent: 0 });
  });
});

describe("toPercent", () => {
  it("rounds to a whole number and guards division by zero", () => {
    expect(toPercent(1, 3)).toBe(33);
    expect(toPercent(2, 3)).toBe(67);
    expect(toPercent(0, 0)).toBe(0);
  });
});

describe("formatClock", () => {
  it.each([
    [0, "0:00"],
    [59.9, "0:59"],
    [65, "1:05"],
    [1800, "30:00"],
    [3725, "1:02:05"],
    [-4, "0:00"],
  ])("formats %s seconds as %s", (seconds, expected) => {
    expect(formatClock(seconds)).toBe(expected);
  });
});

describe("summarizeAttempts", () => {
  const base = { correct: 0, total: 10, durationSec: 60, finishedAt: 0 };

  it("returns empty values when there are no attempts", () => {
    expect(summarizeAttempts([])).toEqual({
      attempts: 0,
      averagePercent: null,
      bestMockPercent: null,
      bestBySubject: {},
    });
  });

  it("averages all attempts and keeps best scores per subject and mock", () => {
    const attempts: Attempt[] = [
      { ...base, id: "1", mode: "mock", subjectId: null, percent: 40 },
      { ...base, id: "2", mode: "mock", subjectId: null, percent: 70 },
      { ...base, id: "3", mode: "practice", subjectId: "science", percent: 50 },
      { ...base, id: "4", mode: "practice", subjectId: "science", percent: 90 },
      { ...base, id: "5", mode: "practice", subjectId: "english", percent: 0 },
    ];
    expect(summarizeAttempts(attempts)).toEqual({
      attempts: 5,
      averagePercent: 50,
      bestMockPercent: 70,
      bestBySubject: { science: 90, english: 0 },
    });
  });
});
