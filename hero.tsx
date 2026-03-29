import Link from 'next/link';
import type { Dictionary } from '@/lib/get-dictionary';
import type { Locale } from '@/i18n/config';

interface HeroProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function Hero({ locale, dictionary }: HeroProps) {
  return (
    <section className="container-shell pt-14 sm:pt-20">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-mesh shadow-soft">
        <div className="absolute inset-0 hero-orb" />
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/0" />
        <div className="relative grid gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:px-14 lg:py-20">
          <div className="max-w-3xl">
            <p className="eyebrow">{dictionary.hero.eyebrow}</p>
            <h1 className="mt-5 max-w-3xl font-display text-4xl tracking-tight text-white sm:text-5xl lg:text-6xl">
              {dictionary.hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-mist/72 sm:text-lg">
              {dictionary.hero.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/${locale}/portfolio`}
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium text-ink transition hover:opacity-90"
              >
                {dictionary.hero.primaryCta}
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                {dictionary.hero.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {dictionary.hero.highlights.map((item) => (
              <div key={item.title} className="glass-panel flex min-h-[220px] flex-col justify-end rounded-[1.75rem] p-6 card-gradient">
                <p className="text-xs uppercase tracking-[0.35em] text-sand/90">{item.kicker}</p>
                <p className="mt-4 font-display text-2xl text-white">{item.title}</p>
                <p className="mt-4 text-sm leading-7 text-mist/70">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
