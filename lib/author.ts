import { getSiteUrl } from '@/lib/site';

export const authorPath = '/author/mike-kosorukov';

export const author = {
  name: 'Mike Kosorukov',
  jobTitle: 'Founder of MKG Lab',
  image: '/photo.png',
  imageWidth: 2025,
  imageHeight: 2025,
  description:
    'Mike Kosorukov is a GTM and product growth advisor. He helps B2B SaaS and AI companies find go-to-market fit and build durable revenue engines.',
  bio: [
    'I am a GTM and Product Growth expert. I started in tech as a founding GTM hire at a YC-backed startup, where I spent months trying to sell a product nobody wanted — until YC and later Reforge reshaped how I approach startup growth.',
    'For the last seven years, I’ve helped multiple B2B SaaS and AI companies find go-to-market fit, drive new bookings, and build durable self-serve revenue engines.',
  ],
  sameAs: [
    'https://www.linkedin.com/in/mkosorukov/',
    'https://x.com/MikeKosorukov',
    'https://t.me/mkosorukov',
  ],
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/mkosorukov/',
      icon: '/icon-linkedin.svg',
      relMe: true,
    },
    {
      label: 'X',
      href: 'https://x.com/MikeKosorukov',
      icon: '/icon-x-twitter.svg',
      relMe: true,
    },
    {
      label: 'WhatsApp',
      href: 'https://api.whatsapp.com/send?phone=66999089830',
      icon: '/icon-whatsapp.svg',
      relMe: false,
    },
    {
      label: 'Telegram',
      href: 'https://t.me/mkosorukov',
      icon: '/icon-telegram.svg',
      relMe: true,
    },
  ],
} as const;

export function authorPageUrl(): string {
  return `${getSiteUrl()}${authorPath}`;
}

export function authorPersonId(): string {
  return `${authorPageUrl()}#person`;
}

export function authorPersonSchema() {
  const pageUrl = authorPageUrl();

  return {
    '@type': 'Person',
    '@id': authorPersonId(),
    name: author.name,
    url: pageUrl,
    image: `${getSiteUrl()}${author.image}`,
    jobTitle: author.jobTitle,
    description: author.description,
    worksFor: {
      '@type': 'Organization',
      name: 'MKG Product Lab',
      url: getSiteUrl(),
    },
    sameAs: [...author.sameAs],
  };
}

export const indexableRobots = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-video-preview': -1,
    'max-image-preview': 'large' as const,
    'max-snippet': -1,
  },
};
