import Link from "next/link";
import { ProgressStats } from "@/components/progress-stats";
import { getQuestionsBySubject, QUESTIONS } from "@/lib/questions";
import { MOCK_MINUTES, MOCK_PER_SUBJECT } from "@/lib/quiz";
import { SUBJECTS } from "@/lib/subjects";

const STEPS = [
  {
    title: "Practise by subject",
    body: "Pick a subject and get the answer with a short explanation after every question.",
  },
  {
    title: "Take a timed mock",
    body: `${SUBJECTS.length * MOCK_PER_SUBJECT} mixed questions in ${MOCK_MINUTES} minutes, scored subject by subject.`,
  },
  {
    title: "Track your progress",
    body: "Scores are saved in your browser so you can see which subjects need more work.",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-16 px-4 py-10 sm:px-6 sm:py-14">
      <section className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="inline-flex rounded-full bg-khaki-soft px-3 py-1 text-sm font-semibold text-khaki-deep">
            For SI and Constable aspirants
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl">
            Prepare for the Telangana Police exam, one test at a time.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-ink-soft text-pretty">
            Subject-wise practice with explanations, timed mock tests and a progress tracker.
            Free, no sign-up, works on any phone or laptop.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/mock-test" className="btn-primary">
              Start a mock test
            </Link>
            <Link href="#subjects" className="btn-secondary">
              Practise by subject
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-card p-6 shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-soft">
            Your progress
          </h2>
          <div className="mt-4">
            <ProgressStats />
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            {QUESTIONS.length} practice questions across {SUBJECTS.length} subjects.{" "}
            <Link href="/progress" className="font-medium text-ink underline underline-offset-4">
              See full history
            </Link>
          </p>
        </div>
      </section>

      <section id="subjects" className="scroll-mt-6">
        <h2 className="text-2xl font-bold tracking-tight">Practise by subject</h2>
        <p className="mt-1 text-ink-soft">Short sets with instant feedback. Retake as often as you like.</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((subject) => (
            <li key={subject.id}>
              <Link
                href={`/practice/${subject.id}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 shadow-sm transition-colors hover:border-ink-soft"
              >
                <span className="text-lg font-semibold">{subject.name}</span>
                <span className="mt-2 flex-1 text-sm text-ink-soft">{subject.description}</span>
                <span className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-ink-soft">
                    {getQuestionsBySubject(subject.id).length} questions
                  </span>
                  <span className="font-semibold text-khaki-deep group-hover:underline">
                    Practise →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold tracking-tight">How it works</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-line bg-card p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-3 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
