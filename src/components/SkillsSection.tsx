import { Code2 } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-colors duration-300 sm:p-8 dark:border-neutral-800 dark:bg-[#141416]">
        <div className="flex items-center gap-3 pb-5 border-b border-neutral-100 dark:border-neutral-800">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100">
            <Code2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white">
              Technical Skills
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Tools, languages, and systems I work with
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="rounded-xl border border-neutral-200/80 bg-neutral-50/60 p-4 transition-colors duration-200 hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900/60 dark:hover:border-neutral-600"
            >
              <h3 className="text-sm font-semibold tracking-tight text-neutral-950 dark:text-white">
                {category.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-800 dark:border-neutral-700/80 dark:bg-neutral-950 dark:text-neutral-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
