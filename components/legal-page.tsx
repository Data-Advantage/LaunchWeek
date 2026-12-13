import Link from "next/link";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12 lg:px-8">
      <nav className="mb-8 flex items-center gap-2 text-sm">
        <Link href="/" className="text-slate-500 transition-colors hover:text-slate-700">
          LaunchWeek
        </Link>
        <span className="text-slate-300">/</span>
        <span className="font-medium text-slate-700">{title}</span>
      </nav>
      <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated {updated}</p>
        <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-700 [&_h2]:mt-8 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-slate-900 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_a]:font-medium [&_a]:text-brand-700 [&_a]:underline">
          {children}
        </div>
      </article>
    </div>
  );
}
