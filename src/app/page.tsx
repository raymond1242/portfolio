import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Header from "@/components/Header";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import LatestPosts from "@/components/LatestPosts";
import { FileTextIcon } from "@/components/icons";
import Image from "next/image";

export default function Home() {
  // overflow-x-clip, not overflow-x-hidden: "hidden" turns <main> into a scroll container, which disables the sticky header
  return (
    <main id="home" className="relative overflow-x-clip bg-white">
      <Header />
      <section className="flex px-6 lg:px-12 lg:py-32 py-20 relative min-h-[90vh] items-center w-full max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 w-full items-center">
          {/* Text Content */}
          <div className="flex flex-col gap-6 flex-1 order-2 lg:order-1">
            <p className="text-lg text-neutral-400 font-light tracking-wide animate-fade-in-up">
              Hi, I&apos;m
            </p>
            <h1 className="text-5xl lg:text-7xl font-bold text-neutral-900 tracking-tight animate-fade-in-up animate-delay-100">
              Raymond Negron
            </h1>
            <p className="text-2xl lg:text-3xl font-light text-neutral-500 -mt-2 animate-fade-in-up animate-delay-200">
              Software Engineer
            </p>

            <div className="mt-4 lg:mt-6 max-w-xl animate-fade-in-up animate-delay-300">
              <p className="text-neutral-600 text-lg leading-relaxed font-light">
                <span className="text-neutral-900 font-medium">5+ years</span> in backend development, cloud-native
                solutions, and data engineering. From <span className="text-neutral-900 font-medium">scalable microservices</span> with
                Python and AWS to <span className="text-neutral-900 font-medium">Snowflake data platforms</span> powered
                by <span className="text-neutral-900 font-medium">AI agents</span>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-6 animate-fade-in-up animate-delay-400">
              <a
                className="group flex items-center justify-center gap-3 px-8 py-4 bg-neutral-900 hover:bg-neutral-800 text-white rounded-full transition-all duration-300 text-base font-medium"
                href="/cv/resume.pdf"
                download="cv"
              >
                <FileTextIcon className="text-lg" />
                <span>Download CV</span>
              </a>
              <a
                className="flex items-center justify-center px-8 py-4 border-2 border-neutral-200 hover:border-neutral-900 text-neutral-700 hover:text-neutral-900 rounded-full transition-all duration-300 text-base font-medium"
                href="#projects"
              >
                View Projects
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative order-1 lg:order-2 shrink-0 animate-blurred-fade-in">
            <div className="relative w-64 h-64 lg:w-96 lg:h-96">
              {/* Image container with shadow */}
              <div className="absolute inset-0 overflow-hidden rounded-full shadow-xl shadow-neutral-400/80">
                <Image
                  src="/images/me.webp"
                  alt="Raymond Negron"
                  fill
                  sizes="(min-width: 1024px) 384px, 256px"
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
