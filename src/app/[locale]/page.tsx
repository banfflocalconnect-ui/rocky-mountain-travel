import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Compass, Snowflake, Sun, Users } from "lucide-react";
import { getSiteContent } from "@/content";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { isValidLocale } from "@/lib/i18n";
import { ROCKIES_PHOTOS } from "@/lib/photos";

const PILLAR_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  winter: Snowflake,
  summer: Sun,
  convenience: Compass,
  private: Users,
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const content = getSiteContent(locale);
  const { home, brand } = content;
  const heroPhoto = ROCKIES_PHOTOS.lakeLouise;

  return (
    <div>
      {/* Hero */}
      <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-[#102c22] text-white sm:min-h-[620px] lg:min-h-[680px]">
        <figure className="absolute inset-0">
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt[locale]}
            fill
            preload
            sizes="100vw"
            className="object-cover object-center"
          />
          <figcaption
            className="absolute"
            style={{ bottom: "1.25rem", right: "1rem" }}
          >
            <PhotoCredit photoId="lakeLouise" />
          </figcaption>
        </figure>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(7, 25, 17, 0.93) 0%, rgba(7, 25, 17, 0.78) 52%, rgba(7, 25, 17, 0.16) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(0deg, rgba(7, 25, 17, 0.56) 0%, transparent 58%, rgba(7, 25, 17, 0.12) 100%)",
          }}
        />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-20 pb-24 sm:px-6 sm:py-24 sm:pb-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center rounded-full border border-white/30 bg-[#102c22] px-3.5 py-1 text-xs font-medium tracking-wide text-emerald-100">
              {home.eyebrow}
            </p>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              {home.heroTitle}
            </h1>
            <p className="mt-3 text-lg font-medium tracking-wide text-emerald-200 sm:text-xl">
              {home.heroSubtitle}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
              {home.heroDescription}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
              <Link
                href={`/${locale}/services`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#133528] shadow-sm transition hover:bg-emerald-50"
              >
                <span>{home.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <span>{home.secondaryCta}</span>
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-xs text-emerald-100/85 sm:text-sm">
              <span>{brand.regionBadge}</span>
              <span className="hidden h-1 w-1 rounded-full bg-emerald-300/60 sm:inline-block" />
              <span>{brand.corePhilosophy}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--glacier)]">
            {home.pillarsEyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
            {home.pillarsTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-600">{home.pillarsSubtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {home.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] ?? Compass;
            return (
              <div
                key={pillar.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-sm transition hover:border-emerald-700/30 hover:shadow-md sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--glacier)]">
                      {pillar.tag}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e9f2ee] text-[var(--pine)]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-neutral-900">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{pillar.summary}</p>
                  <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm text-neutral-700">
                    {pillar.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pine)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <Link
                    href={pillar.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--pine)] transition hover:gap-2"
                  >
                    <span>{pillar.linkLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Destinations */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--muted)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--glacier)]">
              {home.destinationsEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
              {home.destinationsTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              {home.destinationsDescription}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {home.destinations.map((dest) => {
              const photo = ROCKIES_PHOTOS[dest.photoId];

              return (
                <figure
                  key={dest.name}
                  className="group overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div
                    className="relative overflow-hidden bg-[var(--muted)]"
                    style={{ aspectRatio: "4 / 3" }}
                  >
                    <Image
                      src={photo.cardSrc}
                      alt={photo.alt[locale]}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-5">
                    <PhotoCredit photoId={dest.photoId} tone="light" />
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-[var(--glacier)]">
                      {dest.role}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-neutral-900">{dest.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{dest.detail}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Private Travel Banner */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#163f30] to-[#14534d] p-8 text-white shadow-sm sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">
            {home.privateBanner.eyebrow}
          </p>
          <div className="mt-3 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {home.privateBanner.title}
              </h2>
              <p className="mt-2 text-lg font-medium text-emerald-200">
                {home.privateBanner.quote}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-emerald-50/90 sm:text-base">
                {home.privateBanner.description}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href={`/${locale}/private-travel`}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#133528] transition hover:bg-emerald-50"
              >
                <span>{home.privateBanner.cta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process Preview + Final CTA */}
      <section className="border-t border-[var(--border-subtle)] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--glacier)]">
                {home.processEyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                {home.processTitle}
              </h2>
            </div>
            <Link
              href={`/${locale}/how-it-works`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--pine)] hover:underline"
            >
              <span>{home.processCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {home.processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--background)] p-5"
              >
                <span className="inline-flex rounded-lg bg-[#e9f2ee] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--pine)]">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-semibold text-neutral-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--muted)] p-8 text-center sm:p-10">
            <h2 className="text-xl font-bold text-neutral-900 sm:text-2xl">{home.finalCta.title}</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              {home.finalCta.description}
            </p>
            <div className="mt-6">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--pine)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--pine-light)]"
              >
                <span>{home.finalCta.button}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
