import Link from 'next/link';
import type { Dictionary } from '@/lib/get-dictionary';
import type { Locale } from '@/i18n/config';
import { siteConfig } from '@/data/settings';

interface SiteFooterProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function SiteFooter({ locale, dictionary }: SiteFooterProps) {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="container-shell flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm tracking-[0.2em] text-white">{dictionary.brand.name}</p>
          <p className="mt-2 text-sm text-mist/60">{dictionary.footer.builtFor}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-mist/65 sm:items-end">
          <Link href={`/${locale}/portfolio`} className="transition hover:text-white">
            {dictionary.navigation.portfolio}
          </Link>
          <a href={`mailto:${siteConfig.email}`} className="transition hover:text-white">
            {siteConfig.email}
          </a>
          <p>
            © {new Date().getFullYear()} {dictionary.brand.name}. {dictionary.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
