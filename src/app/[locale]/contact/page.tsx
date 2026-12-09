import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactInquiryForm } from "@/components/contact/ContactInquiryForm";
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
    title: content.contact.metaTitle,
    description: content.contact.metaDescription,
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const content = getSiteContent(locale);
  const { contact } = content;

  return (
    <div>
      <PageHeader
        eyebrow={contact.eyebrow}
        title={contact.title}
        lead={contact.lead}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-8 text-sm text-neutral-500">
              {locale === "zh" ? "正在加载咨询表单..." : "Loading inquiry form..."}
            </div>
          }
        >
          <ContactInquiryForm content={content} />
        </Suspense>
      </section>
    </div>
  );
}
