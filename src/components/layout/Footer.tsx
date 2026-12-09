import Link from "next/link";
import { Mail, MapPin, Mountain } from "lucide-react";
import type { SiteContent } from "@/content/types";

interface FooterProps {
  content: SiteContent;
}

export function Footer({ content }: FooterProps) {
  return (
    <footer className="mt-auto border-t border-[var(--border-subtle)] bg-[#14221c] text-neutral-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href={`/${content.locale}`} className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-800/80 text-emerald-100">
                <Mountain className="h-5 w-5" />
              </span>
              <span className="flex flex-col">
                <span className="text-base font-semibold">{content.brand.fullName}</span>
                <span className="text-xs text-emerald-200/80">
                  {content.locale === "zh" ? content.brand.chineseTagline : content.brand.englishTagline}
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-300/90">
              {content.footer.description}
            </p>
            <p className="mt-3 text-xs tracking-wide text-emerald-200/80">
              {content.brand.corePhilosophy} · {content.brand.privatePhilosophy}
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              {content.footer.quickLinksTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {content.nav.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-neutral-300 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              {content.footer.serviceScopeTitle}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-neutral-300/90">
              {content.footer.serviceScopes.map((scope) => (
                <li key={scope} className="leading-snug">
                  {scope}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              {content.footer.contactTitle}
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${content.brand.email}`}
                  className="inline-flex items-start gap-2 break-all text-emerald-200 transition hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{content.brand.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-neutral-300/90">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <span>{content.brand.regionBadge}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-neutral-400 sm:flex sm:items-center sm:justify-between">
          <p>{content.footer.copyright}</p>
          <p className="mt-2 sm:mt-0">{content.brand.englishTagline}</p>
        </div>
      </div>
    </footer>
  );
}
