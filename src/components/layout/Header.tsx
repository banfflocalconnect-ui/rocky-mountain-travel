"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, Mountain, X } from "lucide-react";
import type { SiteContent } from "@/content/types";
import { switchLocalePath, type Locale } from "@/lib/i18n";

interface HeaderProps {
  content: SiteContent;
}

export function Header({ content }: HeaderProps) {
  const pathname = usePathname() || `/${content.locale}`;
  const [mobileOpen, setMobileOpen] = useState(false);

  const targetLocale: Locale = content.locale === "zh" ? "en" : "zh";
  const switchHref = switchLocalePath(pathname, targetLocale);

  const isActive = (href: string) => {
    if (href === `/${content.locale}`) {
      return pathname === href || pathname === `${href}/`;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${content.locale}`}
          className="flex items-center gap-2.5 text-[var(--foreground)] transition hover:opacity-85"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--pine)] text-white">
            <Mountain className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight sm:text-base">
              {content.locale === "zh" ? "畅游落基" : "Rocky Mountain Travel"}
            </span>
            <span className="text-[11px] text-neutral-500">
              {content.locale === "zh" ? "Banff Local Connect · 班夫门户" : "by Banff Local Connect"}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {content.nav.items.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-[#e9f2ee] text-[var(--pine)]"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href={switchHref}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:border-neutral-400 hover:bg-neutral-50 sm:text-sm"
            aria-label={content.locale === "zh" ? "Switch to English" : "切换为中文"}
          >
            <Globe className="h-4 w-4 text-[var(--pine)]" />
            <span>{content.nav.languageSwitchLabel}</span>
          </Link>

          <Link
            href={`/${content.locale}/contact`}
            className="hidden rounded-lg bg-[var(--pine)] px-3.5 py-1.5 text-sm font-medium text-white transition hover:bg-[var(--pine-light)] sm:inline-flex"
          >
            {content.nav.contactCta}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] p-2 text-neutral-700 hover:bg-neutral-100 md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? content.nav.closeMenuLabel : content.nav.openMenuLabel}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-white md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3" aria-label="Mobile navigation">
            {content.nav.items.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-[#e9f2ee] text-[var(--pine)]"
                      : "text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
