import Image from 'next/image';
import Link from 'next/link';
import { formatPostDate, type BlogPost } from '@/lib/posts';

export default function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex w-full max-w-[960px] flex-col overflow-hidden rounded-[5px] border border-solid border-[#3f4367] bg-[#1d2241] transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:-translate-y-1 hover:border-[#5f6387] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8c99eb] md:flex-row"
    >
      <div className="relative h-[220px] w-full shrink-0 overflow-hidden md:h-auto md:w-[42%]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#323966] to-[#232b5c]" />
        <Image
          src={post.coverImage}
          alt={post.coverAlt}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover object-top"
        />
      </div>

      <div className="flex flex-1 flex-col gap-[16px] p-[20px] sm:p-[24px]">
        <div className="flex flex-wrap items-center gap-[8px]">
          {post.tags.map((tag) => (
            <div
              key={tag}
              className="box-border flex items-center rounded-[12px] border border-solid border-[#7078B8] bg-[rgba(112,120,184,0.01)] px-[12px] py-[2px]"
            >
              <p className="whitespace-nowrap text-[12px] font-normal leading-[1.4] text-[#7078B8]">
                {tag}
              </p>
            </div>
          ))}
        </div>

        <p className="text-[13px] font-normal leading-[1.4] text-[#7078B8]">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span aria-hidden="true"> · </span>
          {post.readingMinutes} min read
        </p>

        <h2 className="text-[22px] font-bold leading-[1.15] text-[#dcdff2] sm:text-[24px]">
          {post.title}
        </h2>

        <p className="text-[16px] font-normal leading-[1.5] text-[#a5aee9]">
          {post.description}
        </p>

        <div className="mt-auto flex items-center gap-[7px] pt-[4px]">
          <span className="bg-gradient-to-r from-[#c9d1ff] to-[#8c99eb] bg-clip-text text-[18px] font-medium leading-none tracking-[0.5px] text-transparent transition-all group-hover:from-[#e8edff] group-hover:to-[#b4c0ff]">
            Read article
          </span>
          <div className="relative h-[24px] w-[24px] text-[#8c99eb] transition-transform duration-500 group-hover:translate-x-1">
            <Image src="/arrow-right.svg" alt="" width={24} height={24} className="size-full" />
          </div>
        </div>
      </div>
    </Link>
  );
}
