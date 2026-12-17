import type { Metadata } from "next";
import { ProgressHistory } from "@/components/progress-history";

export const metadata: Metadata = {
  title: "Your progress",
  description: "Scores from your practice sets and mock tests, saved in this browser.",
};

export default function ProgressPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight">Your progress</h1>
      <p className="mt-2 text-ink-soft">
        Saved only in this browser. Clearing browser data or switching devices starts fresh.
      </p>
      <div className="mt-8">
        <ProgressHistory />
      </div>
    </div>
  );
}
