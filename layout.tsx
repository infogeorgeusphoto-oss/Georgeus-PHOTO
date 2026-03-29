import type { Metadata } from 'next';
import './globals.css';
import { siteConfig } from '@/data/settings';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || siteConfig.defaultUrl),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`
  },
  description:
    'Georgeus PHOTO is a multilingual photography portfolio by Giorgi Skhirtladze, featuring wildlife, nature, portraits, and commercial/product work.',
  openGraph: {
    title: siteConfig.name,
    description:
      'A refined multilingual photography portfolio with English, Georgian, and Czech language support.',
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: '/images/portfolio/og-cover.svg',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} social preview`
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description:
      'Multilingual photography portfolio by Giorgi Skhirtladze.',
    images: ['/images/portfolio/og-cover.svg']
  },
  icons: {
    icon: '/images/portfolio/favicon.svg'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans">{children}</body>
    </html>
  );
}
