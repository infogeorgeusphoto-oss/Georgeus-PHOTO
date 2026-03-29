import Image from 'next/image';
import Link from 'next/link';
import type { PortfolioCategory } from '@/data/portfolio';
import type { Locale } from '@/i18n/config';

interface CategoryCardProps {
  category: PortfolioCategory;
  locale: Locale;
}

export function CategoryCard({ category, locale }: CategoryCardProps) {
  return (
    <Link
      href={`/${locale}/portfolio/${category.slug}`}
      className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${category.color}`} />
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={category.cover.src}
          alt={category.cover.alt[locale]}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-xs uppercase tracking-[0.32em] text-sand/85">Georgeus PHOTO</p>
          <h3 className="mt-3 font-display text-2xl text-white">{category.title[locale]}</h3>
        </div>
      </div>
      <div className="relative border-t border-white/10 p-5">
        <p className="text-sm leading-7 text-mist/68">{category.summary[locale]}</p>
      </div>
    </Link>
  );
}
