import { CheckCircle2, User } from "lucide-react";
import { ABOUT_INTERESTS, ABOUT_PARAGRAPHS, PERSONAL_INFO } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-colors duration-300 sm:p-8 dark:border-neutral-800 dark:bg-[#141416]">
        <div className="flex items-center gap-3 pb-5 border-b border-neutral-100 dark:border-neutral-800">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100">
            <User className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white">
              About Me
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              {PERSONAL_INFO.fullName} — {PERSONAL_INFO.subtitleLine}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300 lg:col-span-7">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Core Focus Areas
            </h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {ABOUT_INTERESTS.map((interest) => (
                <li
                  key={interest}
                  className="flex items-center gap-2.5 rounded-lg border border-neutral-200/80 bg-neutral-50/80 px-3.5 py-2.5 text-sm text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-200"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-neutral-700 dark:text-neutral-300"
                    aria-hidden="true"
                  />
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
