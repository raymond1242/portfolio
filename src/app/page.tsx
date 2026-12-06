import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Header from "@/components/Header";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import LatestPosts from "@/components/LatestPosts";
import { ArrowRightIcon, DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from "@/components/icons";
import { contact } from "@/content/contact";
import { posts } from "@/content/posts";
import Image from "next/image";
import Link from "next/link";

const socials = [
  { href: contact.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: contact.github, label: "GitHub", Icon: GithubIcon },
  { href: `mailto:${contact.email}`, label: "Email", Icon: MailIcon },
];

export default function Home() {
  // Newest blog entry, announced at the top of the hero
  const latest = posts[0];
  // overflow-x-clip, not overflow-x-hidden: "hidden" turns <main> into a scroll container, which disables the sticky header
  return (
    <main id="home" className="relative overflow-x-clip bg-white">
      <Header />
      {/* Hero. Same vertical padding as the other sections, so the gap down to the latest posts matches the gaps between
          sections. On desktop the top is a bit shorter (pt-24), since the floating header already adds space above. */}
      <section className="relative flex px-6 lg:px-12 py-20 lg:pt-24 lg:pb-32 items-center w-full max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 w-full items-center">
          {/* Text Content. max-w-full: on mobile the column is only as wide as its content, and the pill title, which does
              not wrap, would otherwise widen it past the screen. */}
          <div className="flex flex-col gap-6 flex-1 min-w-0 max-w-full order-2 lg:order-1">
            {/* Announcement pill: always the newest blog entry, from posts.ts */}
            {latest && (
              <Link
                href={`/blog#${latest.slug}`}
                className="group self-start max-w-full inline-flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border border-neutral-200 bg-white/80 text-sm text-neutral-600 hover:border-neutral-300 hover:text-neutral-900 transition-colors duration-200 animate-fade-in-up"
              >
                <span className="shrink-0 px-2 py-0.5 rounded-full bg-neutral-900 text-xs font-semibold text-white">Latest</span>
                <span className="truncate">{latest.title}</span>
                <ArrowRightIcon className="shrink-0 text-xs transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            )}

            <p className="text-xl lg:text-2xl text-neutral-500 font-light tracking-wide animate-fade-in-up animate-delay-100">
              Hi, I&apos;m
            </p>
            {/* Word by word, each coming into focus from a blur. The space between the spans keeps the text intact for
                screen readers and copy-paste. */}
            <h1 className="text-[2.75rem]/none lg:text-6xl font-semibold text-neutral-900 tracking-tight">
              <span className="inline-block animate-word-in animate-delay-200">Raymond</span>{" "}
              <span className="inline-block animate-word-in animate-delay-350">Negron</span>
            </h1>
            <p className="text-2xl lg:text-3xl font-medium text-neutral-500/80 -mt-2 animate-fade-in-up animate-delay-450">
              Software Engineer
            </p>

            <div className="mt-4 lg:mt-6 max-w-xl animate-fade-in-up animate-delay-550">
              <p className="text-neutral-600 text-lg leading-relaxed font-light">
                <span className="text-neutral-900 font-medium">5+ years</span> in backend development, cloud-native
                solutions, and data engineering. From <span className="text-neutral-900 font-medium">scalable microservices</span> with
                Python and AWS to <span className="text-neutral-900 font-medium">Snowflake data platforms</span> powered
                by <span className="text-neutral-900 font-medium">AI agents</span>.
              </p>
            </div>

            {/* flex-wrap: if the text column gets too narrow for the buttons and the icons on one row, the icons move to the
                next one */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mt-6 animate-fade-in-up animate-delay-650">
              <a
                className="group flex items-center justify-center gap-2 px-6 py-3 whitespace-nowrap border border-transparent bg-neutral-900 hover:bg-neutral-800 text-white rounded-full transition-all duration-300 text-sm font-medium"
                href="/cv/resume.pdf"
                download="cv"
              >
                {/* Nudges down on hover, like a download */}
                <DownloadIcon className="text-base transition-transform duration-300 group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5" />
                <span>Download CV</span>
              </a>
              <a
                className="group flex items-center justify-center px-6 py-3 whitespace-nowrap border border-neutral-200 hover:border-neutral-900 text-neutral-700 hover:text-neutral-900 rounded-full transition-all duration-300 text-sm font-medium"
                href="#projects"
              >
                {/* On hover the label moves 10px left and an arrow slides in after it, into the padding: the button keeps
                    its width, so the icons beside it don't move */}
                <span className="relative transition-[translate] duration-300 group-hover:-translate-x-2.5 group-focus-visible:-translate-x-2.5">
                  View Projects
                  <ArrowRightIcon className="absolute left-full top-1/2 ml-1.5 -translate-y-1/2 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 transition-[opacity,translate] duration-300" />
                </span>
              </a>

              {/* Contact: icon-only links, so each has an aria-label */}
              <div className="flex items-center justify-center gap-1">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    aria-label={label}
                    className="p-2 text-xl text-neutral-400 hover:text-neutral-900 transition-colors duration-200"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative order-1 lg:order-2 shrink-0 animate-blurred-fade-in">
            <div className="relative w-60 h-60 lg:w-88 lg:h-88">
              {/* Image container with a soft shadow */}
              <div className="absolute inset-0 overflow-hidden rounded-full shadow-2xl shadow-neutral-900/30">
                <Image
                  src="/images/me.webp"
                  alt="Raymond Negron"
                  fill
                  sizes="(min-width: 1024px) 352px, 240px"
                  className="object-cover"
                  priority
                />
              </div>

              {/* Subtle border ring */}
              <div className="absolute inset-0 rounded-full border border-neutral-100" />
            </div>
          </div>
        </div>
      </section>

      <LatestPosts />
      <Experience />
      <Education />
      <Projects />
      <Skills />
    </main>
  );
}
