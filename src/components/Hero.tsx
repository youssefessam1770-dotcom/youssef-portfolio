import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-neutral-200/80 bg-neutral-50/70 transition-colors duration-300 dark:border-neutral-800/80 dark:bg-neutral-950"
    >
      {/* Subtle monochrome geometric accent */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[36%] bg-neutral-950/[0.04] dark:bg-white/[0.03] lg:block"
        style={{ clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0% 100%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-start gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Left Content Column */}
          <div className="space-y-6 md:col-span-7 md:pt-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1 text-xs font-medium tracking-wide text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
              <span>{PERSONAL_INFO.university}</span>
              <span aria-hidden="true">•</span>
              <span>{PERSONAL_INFO.major}</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-serif text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12] dark:text-white">
                {PERSONAL_INFO.heroHeading}
              </h1>
              <p className="text-lg font-medium text-neutral-700 sm:text-xl dark:text-neutral-300">
                {PERSONAL_INFO.professionalTitle}
              </p>
              <div
                className="h-px w-24 bg-neutral-300 dark:bg-neutral-700"
                aria-hidden="true"
              />
            </div>

            <p className="max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              {PERSONAL_INFO.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-medium text-neutral-900 transition-all duration-200 hover:border-neutral-950 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-neutral-400 dark:hover:bg-neutral-800"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 transition-colors duration-200 hover:border-neutral-950 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-neutral-400 dark:hover:bg-neutral-800"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  title="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 transition-colors duration-200 hover:border-neutral-950 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-neutral-400 dark:hover:bg-neutral-800"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Upper-Right Portrait Column (positioned slightly above vertical center) */}
          <div className="flex justify-end md:col-span-5 md:-mt-2">
            <div className="w-52 sm:w-60 lg:w-[270px]">
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                <Image
                  src={PERSONAL_INFO.profileImage}
                  alt={`Portrait of ${PERSONAL_INFO.fullName}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 208px, (max-width: 1024px) 240px, 270px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
