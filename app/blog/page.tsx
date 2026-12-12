import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingSection from '@/components/BookingSection';
import DividerSection from '@/components/DividerSection';
import PostCard from '@/components/blog/PostCard';
import { author, authorPageUrl, authorPath, indexableRobots } from '@/lib/author';
import { getAllPosts, getSiteUrl } from '@/lib/posts';

const description =
  'Essays on jobs-to-be-done, customer insight, and go-to-market for B2B tech founders.';

const blogUrl = `${getSiteUrl()}/blog`;

export const metadata: Metadata = {
  title: 'Blog on product growth and go-to-market',
  description,
  authors: [{ name: author.name, url: authorPageUrl() }],
  creator: author.name,
  robots: indexableRobots,
  alternates: {
    canonical: blogUrl,
  },
  openGraph: {
    title: 'Blog on product growth and go-to-market',
    description,
    url: blogUrl,
    siteName: 'MKG Product Lab',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${getSiteUrl()}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'MKG Product Lab - GTM and Product Growth Consulting',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog on product growth and go-to-market',
    description,
    images: [`${getSiteUrl()}/og-image.png`],
    creator: '@mkosorukov',
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const baseUrl = getSiteUrl();

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'MKG Product Lab Blog',
    description,
    url: `${baseUrl}/blog`,
    author: {
      '@type': 'Person',
      '@id': `${authorPageUrl()}#person`,
      name: author.name,
      url: authorPageUrl(),
    },
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      url: `${baseUrl}/blog/${post.slug}`,
    })),
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#171c39]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
      <Header />

      <main>
        <section
          className="relative box-border flex w-full flex-col items-center gap-[40px] overflow-hidden border-b border-solid border-[#3f4367] px-[20px] pt-[80px] pb-[60px] sm:gap-[48px] sm:px-[40px] sm:pt-[90px] sm:pb-[80px] md:px-[60px] md:pt-[100px] lg:px-[80px] lg:pt-[120px] lg:pb-[100px]"
          aria-labelledby="blog-heading"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              backgroundImage: 'url(/300-60-15-monochrome.webp)',
              backgroundRepeat: 'repeat',
              backgroundSize: '350px 350px',
              mixBlendMode: 'soft-light',
              opacity: 0.85,
            }}
          />

          <div className="relative z-10 flex w-full max-w-[1280px] flex-col items-center gap-[8px] text-center">
            <h1
              id="blog-heading"
              className="hero-heading hero-gradient-text w-full font-bold leading-[1.1]"
              style={{ fontSize: 'clamp(36px, 5vw, 64px)' }}
            >
              Writing on growth
            </h1>
            <p className="mt-[8px] max-w-[640px] text-[16px] font-normal leading-[1.6] text-[#a5aee9] sm:text-[17px] md:text-[18px]">
              {description}
            </p>
            <p className="text-[15px] font-normal leading-[1.5] text-[#a5aee9]">
              By{' '}
              <Link href={authorPath} className="text-[#c9d1ff] underline underline-offset-2 hover:text-white">
                {author.name}
              </Link>
            </p>
          </div>

          <div className="relative z-10 flex w-full max-w-[960px] flex-col items-center gap-[20px]">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      </main>

      <DividerSection variant="angled" />
      <BookingSection />
      <Footer />
    </div>
  );
}
