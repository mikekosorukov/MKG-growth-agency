import type { Metadata } from 'next';
import { author, authorPageUrl, indexableRobots } from '@/lib/author';

export const metadata: Metadata = {
  authors: [{ name: author.name, url: authorPageUrl() }],
  creator: author.name,
  robots: indexableRobots,
  openGraph: {
    siteName: 'MKG Product Lab',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@mkosorukov',
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
