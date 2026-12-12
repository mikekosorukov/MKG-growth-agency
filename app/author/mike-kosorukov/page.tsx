import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingSection from '@/components/BookingSection';
import DividerSection from '@/components/DividerSection';
import PostCard from '@/components/blog/PostCard';
import { author, authorPageUrl, authorPersonSchema, indexableRobots } from '@/lib/author';
import { getAllPosts, getSiteUrl } from '@/lib/posts';

const pageUrl = authorPageUrl();

export const metadata: Metadata = {
  title: author.name,
  description: author.description,
  authors: [{ name: author.name, url: pageUrl }],
  creator: author.name,
  robots: indexableRobots,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: 'profile',
    title: author.name,
    description: author.description,
    url: pageUrl,
    firstName: 'Mike',
    lastName: 'Kosorukov',
    username: 'mkosorukov',
    images: [
      {
        url: `${getSiteUrl()}${author.image}`,
        width: author.imageWidth,
        height: author.imageHeight,
        alt: author.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: author.name,
    description: author.description,
    images: [`${getSiteUrl()}${author.image}`],
    creator: '@mkosorukov',
  },
};

export default function AuthorPage() {
  const posts = getAllPosts();
  const siteUrl = getSiteUrl();

  const profileSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: pageUrl,
    name: author.name,
    description: author.description,
    mainEntity: authorPersonSchema(),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
      { '@type': 'ListItem', position: 3, name: author.name, item: pageUrl },
    ],
  };

  const writingSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Articles by ${author.name}`,
    itemListElement: posts.map((post, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${siteUrl}/blog/${post.slug}`,
      name: post.title,
    })),
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#171c39]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(writingSchema) }} />
      <Header />

      <main>
        <section className="relative box-border w-full overflow-hidden border-b border-solid border-[#3f4367] px-[20px] py-[48px] sm:px-[40px] sm:py-[64px] md:px-[60px] lg:px-[80px] lg:py-[80px]">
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

          <div className="relative z-10 mx-auto flex w-full max-w-[960px] flex-col gap-[36px]">
            <Link
              href="/blog"
              className="inline-flex w-fit items-center gap-[8px] text-[13px] font-normal text-[#7078B8] transition-colors hover:text-[#a5aee9]"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              All posts
            </Link>

            <div className="flex flex-col items-start gap-[28px] sm:flex-row sm:gap-[36px]">
              <div className="relative h-[160px] w-[160px] shrink-0 overflow-hidden rounded-full border border-solid border-[#3f4367] bg-[#1d2241] sm:h-[180px] sm:w-[180px]">
                <Image
                  src={author.image}
                  alt={author.name}
                  fill
                  priority
                  sizes="180px"
                  className="object-cover"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col items-start gap-[16px]">
                <div>
                  <p className="mb-[10px] text-[12px] font-normal uppercase leading-[1.4] tracking-wide text-[#ff885d] sm:text-[13px]">
                    Author
                  </p>
                  <h1
                    className="font-bold leading-[1.1] text-[#dcdff2]"
                    style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}
                  >
                    {author.name}
                  </h1>
                  <p className="mt-[8px] text-[16px] font-normal leading-[1.4] text-[#a5aee9]">
                    {author.jobTitle}
                  </p>
                </div>

                <div className="flex max-w-[640px] flex-col gap-[14px]">
                  <p className="text-[16px] font-normal leading-[1.6] text-[#a5aee9] sm:text-[17px]">
                    {author.bio[0]}
                  </p>
                  <p className="text-[16px] font-normal leading-[1.6] text-[#a5aee9] sm:text-[17px]">
                    For the last seven years, I’ve helped multiple B2B SaaS and AI companies{' '}
                    <strong className="font-medium text-[#dcdff2]">
                      find go-to-market fit, drive new bookings, and build durable self-serve revenue engines
                    </strong>
                    .
                  </p>
                </div>

                <ul className="flex items-center gap-[10px]">
                  {author.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel={social.relMe ? 'noopener noreferrer me' : 'noopener noreferrer'}
                        aria-label={social.label}
                        className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-solid border-[#3f4367] bg-[#1d2241] transition-colors hover:border-[#8c99eb]"
                      >
                        <Image src={social.icon} alt="" width={18} height={18} />
                      </a>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/bookings"
                  className="relative flex h-[48px] items-center justify-center border border-[#8c99eb] bg-gradient-to-r from-[#323966] to-[#232b5c] px-[22px] transition-all hover:from-[#3a4170] hover:to-[#2a3467]"
                >
                  <span className="bg-gradient-to-r from-[#c9d1ff] to-[#8c99eb] bg-clip-text text-[16px] font-medium tracking-[0.5px] text-transparent">
                    Talk to me
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {posts.length > 0 && (
          <section
            className="relative box-border flex w-full flex-col items-center gap-[28px] px-[20px] py-[56px] sm:px-[40px] sm:py-[72px] lg:px-[80px]"
            aria-labelledby="author-writing-heading"
          >
            <div className="flex w-full max-w-[960px] flex-col gap-[8px]">
              <h2
                id="author-writing-heading"
                className="text-[26px] font-bold leading-[1.1] text-[#dcdff2] sm:text-[30px]"
              >
                Writing
              </h2>
              <p className="text-[16px] leading-[1.5] text-[#a5aee9]">
                Essays by {author.name}.
              </p>
            </div>
            <div className="flex w-full max-w-[960px] flex-col items-center gap-[20px]">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}
      </main>

      <DividerSection variant="angled" />
      <BookingSection />
      <Footer />
    </div>
  );
}
