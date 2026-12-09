interface PageHeaderProps {
  eyebrow: string;
  title: string;
  lead: string;
  subline?: string;
}

export function PageHeader({ eyebrow, title, lead, subline }: PageHeaderProps) {
  return (
    <section className="border-b border-[var(--border-subtle)] bg-gradient-to-br from-[#133528] via-[#1a4736] to-[#16534e] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h1>
        {subline && (
          <p className="mt-2 text-base font-medium text-emerald-100/90 sm:text-lg">
            {subline}
          </p>
        )}
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
          {lead}
        </p>
      </div>
    </section>
  );
}
