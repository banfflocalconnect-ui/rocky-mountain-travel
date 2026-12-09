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
    title: content.privateTravel.metaTitle,
    description: content.privateTravel.metaDescription,
  };
}

export default async function PrivateTravelPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const content = getSiteContent(locale);
  const { privateTravel } = content;

  return (
    <div>
      <PageHeader
        eyebrow={privateTravel.eyebrow}
        title={privateTravel.title}
        subline={privateTravel.slogan}
        lead={privateTravel.lead}
      />

      {/* Audiences */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
          {privateTravel.audiencesTitle}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {privateTravel.audiences.map((audience) => (
            <div
              key={audience.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--glacier)]">
                {audience.subtitle}
              </p>
              <h3 className="mt-2 text-xl font-bold text-neutral-900">{audience.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">{audience.description}</p>
              <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm text-neutral-700">
                {audience.focuses.map((focus) => (
                  <li key={focus} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pine)]" />
                    <span>{focus}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Customization Dimensions */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--muted)] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
            {privateTravel.dimensionsTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {privateTravel.dimensions.map((dimension) => (
              <div
                key={dimension.title}
                className="rounded-2xl border border-[var(--border-subtle)] bg-white p-5 shadow-sm"
              >
                <h3 className="text-base font-semibold text-neutral-900">{dimension.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {dimension.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[#163f30] p-8 text-white sm:flex sm:items-center sm:justify-between sm:p-10">
            <div className="max-w-xl">
              <h3 className="text-xl font-bold sm:text-2xl">{privateTravel.ctaTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100/90 sm:text-base">
                {privateTravel.ctaDescription}
              </p>
            </div>
            <Link
              href={`/${locale}/contact?topic=private`}
              className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#133528] transition hover:bg-emerald-50 sm:mt-0"
            >
              <span>{privateTravel.ctaButton}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
