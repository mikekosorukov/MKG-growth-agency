import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogArticle from '@/components/blog/BlogArticle';
import { getPostBody } from '@/components/blog/registry';
import { author, authorPageUrl, indexableRobots } from '@/lib/author';
import { getAllPosts, getPostBySlug, getSiteUrl } from '@/lib/posts';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const url = `${getSiteUrl()}/blog/${post.slug}`;
  const image = `${getSiteUrl()}${post.coverImage}`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: author.name, url: authorPageUrl() }],
    creator: author.name,
    robots: indexableRobots,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url,
      siteName: 'MKG Product Lab',
      locale: 'en_US',
      publishedTime: post.date,
      modifiedTime: post.date,
      authors: [authorPageUrl()],
      tags: post.tags,
      images: [
        {
          url: image,
          width: post.coverWidth,
          height: post.coverHeight,
          alt: post.coverAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [image],
      creator: '@mkosorukov',
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const Body = post ? getPostBody(post.slug) : undefined;
  if (!post || !Body) notFound();

  return (
    <BlogArticle post={post}>
      <Body />
    </BlogArticle>
  );
}
