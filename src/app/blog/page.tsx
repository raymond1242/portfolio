import type { Metadata } from "next"
import type { CSSProperties } from "react"
import Image from "next/image"
import Header from "@/components/Header"
import { CalendarIcon, FileTextIcon, GithubIcon, GlobalIcon, LocationIcon, ScheduleIcon, TrophyIcon } from "@/components/icons"
import { formatPostDate, posts, type PostImage, type PostLinkKind } from "@/content/posts"
import { baseOpenGraph, site } from "@/content/site"

const linkIcons: Record<PostLinkKind, { Icon: typeof GlobalIcon; color: string }> = {
  website: { Icon: GlobalIcon, color: "text-blue-500" },
  results: { Icon: TrophyIcon, color: "text-amber-500" },
  program: { Icon: ScheduleIcon, color: "text-emerald-500" },
  code: { Icon: GithubIcon, color: "text-neutral-900" },
  paper: { Icon: FileTextIcon, color: "text-red-500" },
}

const description = "Conferences, certifications and notes on what Raymond Negron is learning and building."

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: { canonical: "/blog" },
  openGraph: { ...baseOpenGraph, title: `Blog | ${site.name}`, description, url: "/blog" },
}

// No per-entry pages, by design: links point at /blog#slug
export default function Blog () {
  return (
    <main className="relative overflow-x-clip bg-white">
      <Header />
      <section className="py-20 lg:py-32 px-6 lg:px-12 max-w-6xl mx-auto">
        <div className="mb-16 animate-fade-in-up">
          <p className="text-sm font-medium text-neutral-400 uppercase tracking-wider mb-2">Blog</p>
          <h1 className="text-4xl lg:text-5xl font-bold text-neutral-900">Notes &amp; activities</h1>
          <p className="mt-4 max-w-xl text-lg font-light text-neutral-500">
            Conferences, certifications and what I&apos;m learning along the way.
          </p>
        </div>

        <div className="divide-y divide-neutral-100 border-y border-neutral-100">
          {posts.map((post) => (
            <article
              key={post.slug}
              id={post.slug}
              className="reveal grid lg:grid-cols-[12rem_1fr] gap-4 lg:gap-12 py-10 lg:py-12"
            >
              <div className="flex flex-wrap lg:flex-col items-center lg:items-start gap-x-4 gap-y-2 text-sm text-neutral-500">
                <span className="px-3 py-1 text-xs font-semibold bg-neutral-100 text-neutral-600 rounded-full">
                  {post.type}
                </span>
                <span className="flex items-center gap-2">
                  <CalendarIcon className="text-blue-500" />
                  <time dateTime={post.date}>{formatPostDate(post)}</time>
                </span>
                {post.location && (
                  <span className="flex items-center gap-2">
                    <LocationIcon className="text-red-500" />
                    {post.location}
                  </span>
                )}
              </div>

              <div className="max-w-2xl">
                <h2 className="text-2xl lg:text-3xl font-bold text-neutral-900">{post.title}</h2>
                <div className="mt-4 space-y-4 text-neutral-600 font-light leading-relaxed lg:text-lg">
                  {post.body.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {post.links && post.links.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {post.links.map((link) => {
                      const { Icon, color } = linkIcons[link.kind]
                      return (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-200 bg-white text-sm font-medium text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50 hover:text-neutral-900 transition-colors duration-200"
                        >
                          <Icon className={`text-base ${color}`} />
                          <span>{link.label}</span>
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      )
                    })}
                  </div>
                )}

                {post.images && post.images.length > 0 && <Gallery images={post.images} />}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

// The images' sizes come from these: keep them in step with max-w-2xl and px-6
const COLUMN = 672
const COLUMN_FROM = 720
const GAP = 12 // gap-3

// Row items grow by aspect ratio, so they all render at the same height
function Gallery ({ images }: { images: PostImage[] }) {
  const [first, ...rest] = images
  const ratios = rest.map((image) => image.width / image.height)
  const total = ratios.reduce((sum, ratio) => sum + ratio, 0)
  const gaps = GAP * (rest.length - 1)

  return (
    <div className="mt-8 flex flex-col gap-3">
      <Photo image={first} sizes={`(min-width: ${COLUMN_FROM}px) ${COLUMN}px, calc(100vw - 48px)`} />
      {rest.length > 0 && (
        <div className="flex gap-3">
          {rest.map((image, index) => {
            const share = ratios[index] / total
            return (
              <Photo
                key={image.src}
                image={image}
                style={{ flex: `${ratios[index]} 1 0%` }}
                sizes={`(min-width: ${COLUMN_FROM}px) ${Math.ceil((COLUMN - gaps) * share)}px, calc((100vw - ${48 + gaps}px) * ${share.toFixed(3)})`}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}

// Inset outline, not a border, which would make the row heights uneven
function Photo ({ image, sizes, style }: { image: PostImage; sizes: string; style?: CSSProperties }) {
  return (
    <div style={style} className="min-w-0 overflow-hidden rounded-xl outline outline-neutral-200/70 -outline-offset-1">
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} className="block w-full h-auto" />
    </div>
  )
}
