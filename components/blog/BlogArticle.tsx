import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingSection from '@/components/BookingSection';
import DividerSection from '@/components/DividerSection';
import { author, authorPath, authorPersonSchema } from '@/lib/author';
import { formatPostDate, getAllPosts, getSiteUrl, type BlogPost, type TocItem } from '@/lib/posts';

const proseClassName = [
  '[&_h2]:scroll-mt-[110px] [&_h2]:mt-[48px] [&_h2]:mb-[16px] [&_h2]:text-[22px] [&_h2]:font-bold [&_h2]:leading-[1.15] [&_h2]:text-[#dcdff2]',
  'sm:[&_h2]:text-[26px] md:[&_h2]:text-[30px]',
  '[&_h3]:scroll-mt-[110px] [&_h3]:mt-[32px] [&_h3]:mb-[12px] [&_h3]:text-[18px] [&_h3]:font-bold [&_h3]:leading-[1.25] [&_h3]:text-[#dcdff2]',
  'sm:[&_h3]:text-[20px]',
  '[&_p]:mb-[16px] [&_p]:text-[16px] [&_p]:font-normal [&_p]:leading-[1.7] [&_p]:text-[#a5aee9]',
  'sm:[&_p]:text-[17px]',
  '[&_strong]:font-medium [&_strong]:text-[#dcdff2]',
  '[&_em]:text-[#c5caf0]',
  '[&_a]:text-[#8c99eb] [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-[#c9d1ff]',
  '[&_ul]:mb-[16px] [&_ul]:list-disc [&_ul]:pl-[22px]',
  '[&_ol]:mb-[16px] [&_ol]:list-decimal [&_ol]:pl-[22px]',
  '[&_li]:mb-[6px] [&_li]:text-[16px] [&_li]:font-normal [&_li]:leading-[1.7] [&_li]:text-[#a5aee9]',
  'sm:[&_li]:text-[17px]',
  '[&_blockquote]:my-[28px] [&_blockquote]:border-l-[3px] [&_blockquote]:border-[#8c99eb] [&_blockquote]:bg-[#1d2241] [&_blockquote]:px-[20px] [&_blockquote]:py-[4px]',
  '[&_blockquote_p]:text-[#c5caf0]',
].join(' ');

function TocList({ items }: { items: TocItem[] }) {
  return (
    <ol className="flex flex-col gap-[8px]">
      {items.map((item) => (
        <li key={item.id} className={item.level === 3 ? 'pl-[12px]' : undefined}>
          <a
            href={`#${item.id}`}
            className="text-[14px] font-normal leading-[1.4] text-[#a5aee9] transition-colors hover:text-white"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function BlogArticle({ post, children }: { post: BlogPost; children: ReactNode }) {
  const baseUrl = getSiteUrl();
  const url = `${baseUrl}/blog/${post.slug}`;
  const others = getAllPosts().filter((candidate) => candidate.slug !== post.slug);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'en',
    author: authorPersonSchema(),
    isPartOf: {
      '@type': 'Blog',
      name: 'MKG Product Lab Blog',
      url: `${baseUrl}/blog`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'MKG Product Lab',
      url: baseUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/logo.png`,
      },
    },
    image: [`${baseUrl}${post.coverImage}`],
    mainEntityOfPage: url,
    url,
    keywords: post.tags.join(', '),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#171c39]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />

      <main className="relative">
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

        <article className="relative z-10 w-full border-b border-solid border-[#3f4367] px-[20px] py-[48px] sm:px-[40px] sm:py-[64px] md:px-[60px] lg:px-[80px] lg:py-[80px]">
          <div className="mx-auto flex max-w-[1100px] items-start gap-[40px] xl:gap-[56px]">
            <aside className="sticky top-[100px] hidden max-h-[calc(100vh-120px)] w-[220px] shrink-0 overflow-y-auto lg:block">
              <p className="mb-[14px] text-[12px] font-normal uppercase leading-[1.4] tracking-wide text-[#ff885d]">
                On this page
              </p>
              <TocList items={post.toc} />
            </aside>

            <div className="min-w-0 flex-1">
              <Link
                href="/blog"
                className="mb-[32px] inline-flex items-center gap-[8px] text-[13px] font-normal text-[#7078B8] transition-colors hover:text-[#a5aee9]"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                All posts
              </Link>

              <header className="mb-[28px]">
                <p className="mb-[14px] text-[12px] font-normal uppercase leading-[1.4] tracking-wide text-[#ff885d] sm:text-[13px]">
                  Writing
                </p>
                <h1
                  className="mb-[16px] font-bold leading-[1.12] text-[#dcdff2]"
                  style={{ fontSize: 'clamp(28px, 3.4vw, 44px)' }}
                >
                  {post.title}
                </h1>
                <p className="mb-[24px] max-w-[680px] text-[17px] font-normal leading-[1.5] text-[#a5aee9] sm:text-[18px]">
                  {post.description}
                </p>

                <div className="flex flex-wrap items-center gap-x-[20px] gap-y-[12px]">
                  <Link
                    href={authorPath}
                    className="group flex items-center gap-[10px] rounded-[4px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8c99eb]"
                  >
                    <div className="relative h-[48px] w-[48px] shrink-0 overflow-hidden rounded-full bg-[#a5aee9]/75">
                      <Image
                        src="/mike_avatar.svg"
                        alt=""
                        fill
                        className="translate-x-[-3%] translate-y-[2%] scale-[1.45] object-contain"
                      />
                    </div>
                    <div className="flex flex-col gap-[2px]">
                      <p className="text-[14px] font-medium leading-[1.2] text-[#dcdff2] group-hover:text-white">
                        {author.name}
                      </p>
                      <p className="text-[12px] font-normal leading-[1.3] text-[#a5aee9]">{author.jobTitle}</p>
                    </div>
                  </Link>
                  <p className="text-[14px] font-normal leading-[1.4] text-[#7078B8]">
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                    <span aria-hidden="true"> · </span>
                    {post.readingMinutes} min read
                  </p>
                </div>
              </header>

              <details className="mb-[28px] rounded-[5px] border border-solid border-[#3f4367] bg-[#1d2241] px-[16px] py-[12px] lg:hidden">
                <summary className="cursor-pointer text-[14px] font-medium text-[#dcdff2]">On this page</summary>
                <div className="pt-[14px]">
                  <TocList items={post.toc} />
                </div>
              </details>

              <div className={proseClassName}>{children}</div>
            </div>
          </div>
        </article>

        {others.length > 0 && (
          <section className="relative z-10 px-[20px] py-[56px] sm:px-[40px] lg:px-[80px]" aria-labelledby="more-writing-heading">
            <div className="mx-auto flex w-full max-w-[960px] flex-col gap-[24px]">
              <h2 id="more-writing-heading" className="text-[26px] font-bold leading-[1.1] text-[#dcdff2] sm:text-[30px]">
                More writing
              </h2>
              <ul className="flex flex-col gap-[12px]">
                {others.map((other) => (
                  <li key={other.slug}>
                    <Link href={`/blog/${other.slug}`} className="text-[18px] text-[#c9d1ff] underline underline-offset-2 hover:text-white">
                      {other.title}
                    </Link>
                  </li>
                ))}
              </ul>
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
