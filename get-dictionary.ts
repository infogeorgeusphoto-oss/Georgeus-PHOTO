import en from '@/i18n/messages/en';
import ka from '@/i18n/messages/ka';
import cs from '@/i18n/messages/cs';
import type { Locale } from '@/i18n/config';

const dictionaries = { en, ka, cs } as const;

export type Dictionary = (typeof dictionaries)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
