import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getSiteContent } from "@/content";
import { isValidLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const content = getSiteContent(locale);
  return {
    title: content.howItWorks.metaTitle,
    description: content.howItWorks.metaDescription,
  };
}

export default async function HowItWorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const content = getSiteContent(locale);
  const { howItWorks } = content;

  return (
    <div>
      <PageHeader
        eyebrow={howItWorks.eyebrow}
        title={howItWorks.title}
        lead={howItWorks.lead}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {howItWorks.steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--pine)] font-mono text-sm font-bold text-white">
                  {step.number}
                </span>
                <h2 className="text-xl font-bold text-neutral-900">{step.title}</h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                {step.description}
              </p>
              <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm text-neutral-700">
                {step.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pine)]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Checklist */}
        <div className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--muted)] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-neutral-900">{howItWorks.checklistTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
            {howItWorks.checklistIntro}
          </p>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {howItWorks.checklist.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-white p-4 text-sm text-neutral-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--pine)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-lg font-semibold text-neutral-900">{howItWorks.ctaTitle}</h3>
            <p className="mt-1 text-sm text-neutral-600">{howItWorks.ctaDescription}</p>
          </div>
          <Link
            href={`/${locale}/contact`}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[var(--pine)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--pine-light)]"
          >
            <span>{howItWorks.ctaButton}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
