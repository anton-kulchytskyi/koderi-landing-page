import { localizationData } from '@/data/localizationData';

export const locales = ['uk', 'en'] as const;

export type Locale = keyof typeof localizationData; // "uk" | "en"

export function getTranslations(locale: Locale) {
  return localizationData[locale];
}
