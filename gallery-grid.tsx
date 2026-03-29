import Image from 'next/image';
import type { PortfolioCategory } from '@/data/portfolio';
import type { Locale } from '@/i18n/config';

interface GalleryGridProps {
  category: PortfolioCategory;
  locale: Locale;
}

export function GalleryGrid({ category, locale }: GalleryGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {category.images.map((image, index) => (
        <figure key={image.src} className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5">
          <div className="relative aspect-[4/5]">
            <Image
              src={image.src}
              alt={image.alt[locale]}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
              priority={index === 0}
            />
          </div>
          <figcaption className="border-t border-white/10 px-5 py-4 text-sm text-mist/70">
            {image.caption[locale]}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
