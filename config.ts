export const locales = ['en', 'ka', 'cs'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeLabels: Record<Locale, string> = {
  en: 'English',
  ka: 'ქართული',
  cs: 'Čeština'
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
