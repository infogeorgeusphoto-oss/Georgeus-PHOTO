import type { MetadataRoute } from 'next';
import { portfolioCategories } from '@/data/portfolio';
import { locales } from '@/i18n/config';
import { siteConfig } from '@/data/settings';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.defaultUrl;
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    entries.push({
      url: `${base}/${locale}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1
    });

    entries.push({
      url: `${base}/${locale}/portfolio`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9
    });

    entries.push({
      url: `${base}/${locale}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7
    });

    for (const category of portfolioCategories) {
      entries.push({
        url: `${base}/${locale}/portfolio/${category.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8
      });
    }
  }

  return entries;
}
