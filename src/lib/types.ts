export type SubjectId =
  | "telangana"
  | "polity"
  | "science"
  | "arithmetic"
  | "reasoning"
  | "english";

export interface Subject {
  id: SubjectId;
  name: string;
  shortName: string;
  description: string;
}

export interface Question {
  id: string;
  subject: SubjectId;
  text: string;
  options: string[];
  /** The exact text of the correct option. */
  answer: string;
  explanation: string;
}

export type QuizMode = "practice" | "mock";

/** Selected option text, keyed by question id. */
export type Responses = Record<string, string | undefined>;

export interface SubjectScore {
  correct: number;
  total: number;
}

export interface QuizResult {
  correct: number;
  wrong: number;
  skipped: number;
  total: number;
  percent: number;
  bySubject: Partial<Record<SubjectId, SubjectScore>>;
}

export interface Attempt {
  id: string;
  mode: QuizMode;
  /** Set for practice attempts; mock tests mix every subject. */
  subjectId: SubjectId | null;
  correct: number;
  total: number;
  percent: number;
  durationSec: number;
  finishedAt: number;
}
