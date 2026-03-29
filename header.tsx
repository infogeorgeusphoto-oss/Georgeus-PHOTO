'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Dictionary } from '@/lib/get-dictionary';
import type { Locale } from '@/i18n/config';
import { LanguageSwitcher } from '@/components/language-switcher';

interface SiteHeaderProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function SiteHeader({ locale, dictionary }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);

  const links = [
    { href: `/${locale}`, label: dictionary.navigation.home },
    { href: `/${locale}/portfolio`, label: dictionary.navigation.portfolio },
    { href: `/${locale}/contact`, label: dictionary.navigation.contact }
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-xl">
      <div className="container-shell flex items-center justify-between gap-4 py-4">
        <Link href={`/${locale}`} className="flex flex-col">
          <span className="text-lg font-semibold tracking-[0.2em] text-white">{dictionary.brand.name}</span>
          <span className="text-xs uppercase tracking-[0.3em] text-mist/50">{dictionary.brand.tagline}</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-mist/75 transition hover:text-white">
              {link.label}
            </Link>
          ))}
          <LanguageSwitcher locale={locale} />
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <div className="container-shell border-t border-white/10 pb-4 lg:hidden">
          <div className="mt-4 flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-2xl px-4 py-3 text-sm text-mist/80 transition hover:bg-white/10 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <LanguageSwitcher locale={locale} />
          </div>
        </div>
      ) : null}
    </header>
  );
}
