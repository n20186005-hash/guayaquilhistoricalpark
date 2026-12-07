import type { Locale } from "@/i18n/translations";
import aboutData from "./nearby-about.json";

export const nearbyManagement: Partial<Record<string, Record<Locale, string>>> = Object.fromEntries(
  aboutData.groups.flatMap(({ slugs, roles }) => slugs.map((slug) => [slug, roles])),
);

export const nearbyAccessFaq: Partial<Record<string, Record<Locale, { question: string; answer: string }>>> = aboutData.faq;
