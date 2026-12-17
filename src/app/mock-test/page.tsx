import type { Metadata } from "next";
import { Quiz } from "@/components/quiz";
import { QUESTIONS } from "@/lib/questions";
import { MOCK_MINUTES } from "@/lib/quiz";

export const metadata: Metadata = {
  title: "Mock test",
  description: `A timed ${MOCK_MINUTES}-minute mock test mixing every subject, with a subject-wise score report.`,
};

export default function MockTestPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight">Mock test</h1>
      <p className="mt-2 text-ink-soft">
        Mixed questions from every subject under exam-style time pressure. A new random set
        each time.
      </p>
      <div className="mt-8">
        <Quiz mode="mock" pool={[...QUESTIONS]} />
      </div>
    </div>
  );
}
