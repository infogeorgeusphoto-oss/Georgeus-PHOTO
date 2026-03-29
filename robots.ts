import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/settings';

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.defaultUrl;

  return {
    rules: {
      userAgent: '*',
      allow: '/'
    },
    sitemap: `${base}/sitemap.xml`
  };
}
