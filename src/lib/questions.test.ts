import { describe, expect, it } from "vitest";
import { getQuestionsBySubject, QUESTIONS } from "./questions";
import { MOCK_PER_SUBJECT } from "./quiz";
import { SUBJECTS } from "./subjects";

describe("question bank", () => {
  it("uses unique question ids", () => {
    const ids = QUESTIONS.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(QUESTIONS.map((q) => [q.id, q] as const))(
    "%s has four distinct options and exactly one matching answer",
    (_id, question) => {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.options.filter((o) => o === question.answer)).toHaveLength(1);
      expect(question.text.trim()).not.toBe("");
      expect(question.explanation.trim()).not.toBe("");
    },
  );

  it("only uses known subjects", () => {
    const known = new Set(SUBJECTS.map((s) => s.id));
    for (const question of QUESTIONS) {
      expect(known.has(question.subject)).toBe(true);
    }
  });

  it("has enough questions in every subject for a full mock test", () => {
    for (const subject of SUBJECTS) {
      expect(getQuestionsBySubject(subject.id).length).toBeGreaterThanOrEqual(MOCK_PER_SUBJECT);
    }
  });

  it("does not always put the answer in the same position", () => {
    const positions = new Set(QUESTIONS.map((q) => q.options.indexOf(q.answer)));
    expect(positions.size).toBe(4);
  });
});
