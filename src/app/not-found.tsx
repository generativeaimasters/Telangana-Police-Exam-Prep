import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-khaki-deep">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-3 text-ink-soft">
        This page doesn&apos;t exist. Pick a subject or take a mock test instead.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/#subjects" className="btn-primary">
          Browse subjects
        </Link>
        <Link href="/mock-test" className="btn-secondary">
          Take a mock test
        </Link>
      </div>
    </div>
  );
}
