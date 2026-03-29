'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localeLabels, locales } from '@/i18n/config';

interface LanguageSwitcherProps {
  locale: (typeof locales)[number];
}

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname();

  const makeHref = (nextLocale: string) => {
    if (!pathname) {
      return `/${nextLocale}`;
    }

    const segments = pathname.split('/').filter(Boolean);
    if (segments.length === 0) {
      return `/${nextLocale}`;
    }

    segments[0] = nextLocale;
    return `/${segments.join('/')}`;
  };

  return (
    <div className="inline-flex rounded-full border border-white/10 bg-white/5 p-1 text-xs text-mist/70 backdrop-blur">
      {locales.map((item) => {
        const active = item === locale;
        return (
          <Link
            key={item}
            href={makeHref(item)}
            className={`rounded-full px-3 py-2 transition ${
              active ? 'bg-white text-ink' : 'hover:bg-white/10 hover:text-white'
            }`}
          >
            {localeLabels[item]}
          </Link>
        );
      })}
    </div>
  );
}
