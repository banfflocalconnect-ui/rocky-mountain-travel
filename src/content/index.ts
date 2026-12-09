import { zhContent } from "@/content/zh";
import { enContent } from "@/content/en";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/lib/i18n";

const CONTENT_MAP: Record<Locale, SiteContent> = {
  zh: zhContent,
  en: enContent,
};

export function getSiteContent(locale: Locale): SiteContent {
  return CONTENT_MAP[locale];
}
