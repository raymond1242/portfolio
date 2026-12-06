import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon } from "@/components/icons"
import { formatPostDate, posts } from "@/content/posts"

// Home page section, right after the hero, with the 3 most recent blog entries. Each row shows a small thumbnail (the
// entry's first image) and links to the full entry on /blog. It has no nav link of its own: the scrollspy counts it
// as part of "Home", and the "Blog" link is current on /blog only.
export default function LatestPosts () {
  const latest = posts.slice(0, 3)
  if (latest.length === 0) return null

  return (
    <section id="latest" className="py-20 lg:py-32 px-6 lg:px-12 max-w-6xl mx-auto">
      <div className="mb-16 reveal">
        <p className="text-sm font-medium text-neutral-400 uppercase tracking-wider mb-2">Blog</p>
        <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 text-balance">What I&apos;ve been up to</h2>
      </div>

      <div className="divide-y divide-neutral-100 border-y border-neutral-100">
        {latest.map((post) => {
          const cover = post.images?.[0]
          return (
            <Link
              key={post.slug}
              href={`/blog#${post.slug}`}
              className="reveal group flex items-center gap-4 sm:gap-6 py-6"
            >
              {cover && (
                <div className="relative shrink-0 w-24 sm:w-40 aspect-4/3 overflow-hidden rounded-lg sm:rounded-xl outline outline-neutral-200/70 -outline-offset-1">
                  {/* Decorative: the link's text already names the entry */}
                  <Image src={cover.src} alt="" fill sizes="(min-width: 640px) 160px, 96px" className="object-cover" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                  <span className="px-3 py-1 text-xs font-semibold bg-neutral-100 text-neutral-600 rounded-full">
                    {post.type}
                  </span>
                  <time dateTime={post.date} className="text-sm text-neutral-500">
                    {formatPostDate(post)}
                  </time>
                </div>
                <h3 className="text-lg font-bold text-neutral-900">{post.title}</h3>
                {/* Two lines at most on mobile, where the thumbnail narrows the text */}
                <p className="text-neutral-500 font-light max-sm:line-clamp-2">{post.summary}</p>
              </div>
              {/* max-sm:hidden, not hidden: the icon's own inline-block class would override a plain `hidden` */}
              <ArrowRightIcon className="max-sm:hidden shrink-0 text-neutral-300 group-hover:text-neutral-900 group-hover:translate-x-1 transition-all duration-200" />
            </Link>
          )
        })}
      </div>

      <Link
        href="/blog"
        className="reveal inline-flex items-center gap-2 mt-8 text-sm font-semibold text-neutral-500 hover:text-neutral-900 transition-colors"
      >
        <span>All posts</span>
        <ArrowRightIcon className="text-xs" />
      </Link>
    </section>
  )
}
