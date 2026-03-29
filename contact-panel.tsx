import { Camera, Instagram, Mail, Phone } from 'lucide-react';
import type { Dictionary } from '@/lib/get-dictionary';
import { siteConfig } from '@/data/settings';

interface ContactPanelProps {
  dictionary: Dictionary;
}

export function ContactPanel({ dictionary }: ContactPanelProps) {
  const items = [
    {
      icon: Mail,
      label: dictionary.contact.email,
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`
    },
    {
      icon: Phone,
      label: dictionary.contact.callPrimary,
      value: siteConfig.phonePrimaryLabel,
      href: `tel:${siteConfig.phonePrimary}`
    },
    {
      icon: Phone,
      label: dictionary.contact.callSecondary,
      value: siteConfig.phoneSecondaryLabel,
      href: `tel:${siteConfig.phoneSecondary}`
    },
    {
      icon: Instagram,
      label: dictionary.contact.instagram,
      value: siteConfig.instagramLabel,
      href: siteConfig.instagramUrl
    }
  ];

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-soft sm:p-8">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sand">
        <Camera size={20} />
      </div>
      <h3 className="mt-6 text-2xl font-semibold text-white">{dictionary.contact.title}</h3>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-mist/68">{dictionary.contact.description}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;
          const external = item.href.startsWith('http');

          return (
            <a
              key={item.label}
              href={item.href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer' : undefined}
              className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5 transition hover:border-white/20 hover:bg-white/[0.06]"
            >
              <div className="flex items-center gap-3 text-sand">
                <Icon size={18} />
                <span className="text-xs uppercase tracking-[0.3em] text-mist/55">{item.label}</span>
              </div>
              <p className="mt-4 text-base text-white">{item.value}</p>
            </a>
          );
        })}
      </div>
    </div>
  );
}
