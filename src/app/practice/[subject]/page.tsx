import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Quiz } from "@/components/quiz";
import { getQuestionsBySubject } from "@/lib/questions";
import { getSubject, SUBJECTS } from "@/lib/subjects";

export function generateStaticParams() {
  return SUBJECTS.map((subject) => ({ subject: subject.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/practice/[subject]">): Promise<Metadata> {
  const subject = getSubject((await params).subject);
  return subject
    ? { title: `${subject.name} practice`, description: subject.description }
    : {};
}

export default async function PracticePage({ params }: PageProps<"/practice/[subject]">) {
  const subject = getSubject((await params).subject);
  if (!subject) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Link href="/#subjects" className="text-sm font-medium text-ink-soft hover:text-ink">
        ← All subjects
      </Link>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">{subject.name}</h1>
      <p className="mt-2 text-ink-soft">{subject.description}</p>
      <div className="mt-8">
        <Quiz mode="practice" subjectId={subject.id} pool={getQuestionsBySubject(subject.id)} />
      </div>
    </div>
  );
}
