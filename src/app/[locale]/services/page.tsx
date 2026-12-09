import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Compass, Info, Snowflake, Sun, Users } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getSiteContent } from "@/content";
import { isValidLocale } from "@/lib/i18n";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  winter: Snowflake,
  summer: Sun,
  convenience: Compass,
  private: Users,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const content = getSiteContent(locale);
  return {
    title: content.services.metaTitle,
    description: content.services.metaDescription,
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const content = getSiteContent(locale);
  const { services } = content;

  return (
    <div>
      <PageHeader
        eyebrow={services.eyebrow}
        title={services.title}
        lead={services.lead}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Transparency banner */}
        <div className="mb-10 rounded-2xl border border-emerald-200 bg-[#eff6f3] p-4 text-sm leading-relaxed text-[#164232]">
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{services.noteBanner}</p>
          </div>
        </div>

        {/* Service cards */}
        <div className="space-y-8">
          {services.categories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Compass;
            return (
              <article
                id={category.id}
                key={category.id}
                className="scroll-mt-24 rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#e9f2ee] px-3 py-1 text-xs font-semibold tracking-wider text-[var(--pine)]">
                      <Icon className="h-3.5 w-3.5" />
                      <span>{category.badge}</span>
                    </div>
                    <h2 className="mt-4 text-2xl font-bold text-neutral-900">{category.title}</h2>
                    <p className="mt-1 text-sm font-medium text-[var(--glacier)]">
                      {category.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                      {category.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {category.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl bg-[var(--background)] p-3 text-sm text-neutral-700"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pine)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 text-xs font-medium text-neutral-500 sm:text-sm">
                      {category.suitableFor}
                    </p>
                  </div>

                  <div className="shrink-0 pt-2">
                    <Link
                      href={`/${locale}/contact?topic=${category.inquiryTopic}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[var(--pine)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--pine-light)]"
                    >
                      <span>{category.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Service boundary note */}
        <div className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--muted)] p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-neutral-900">{services.transparencyTitle}</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-neutral-600">
            {services.transparencyPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-500" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
