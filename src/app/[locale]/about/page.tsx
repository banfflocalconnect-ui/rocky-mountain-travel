import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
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
    title: content.about.metaTitle,
    description: content.about.metaDescription,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const content = getSiteContent(locale);
  const { about, brand } = content;

  return (
    <div>
      <PageHeader
        eyebrow={about.eyebrow}
        title={about.title}
        lead={about.lead}
        subline={brand.fullName}
      />

      {/* Brand Architecture */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
          {about.architectureTitle}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {about.architectureCards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-sm sm:p-8"
            >
              <span className="inline-flex rounded-full bg-[#e9f2ee] px-3 py-1 text-xs font-semibold text-[var(--pine)]">
                {card.badge}
              </span>
              <h3 className="mt-4 text-xl font-bold text-neutral-900">{card.title}</h3>
              <p className="mt-1 text-sm font-medium text-[var(--glacier)]">{card.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--muted)] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
            {about.philosophyTitle}
          </h2>
          <blockquote className="mt-5 rounded-2xl border-l-4 border-[var(--pine)] bg-white p-6 text-lg font-semibold text-[var(--pine)] shadow-sm">
            {about.philosophyQuote}
          </blockquote>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-700">
            {about.philosophyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Principles + CTA */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
          {about.principlesTitle}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {about.principles.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-neutral-900">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-lg font-semibold text-neutral-900">{about.ctaTitle}</h3>
            <p className="mt-1 text-sm text-neutral-600">{about.ctaDescription}</p>
          </div>
          <Link
            href={`/${locale}/contact`}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[var(--pine)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--pine-light)]"
          >
            <span>{about.ctaButton}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
