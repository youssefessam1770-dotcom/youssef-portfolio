import { Briefcase, GraduationCap } from "lucide-react";
import { EXPERIENCE_ITEMS, PERSONAL_INFO } from "@/data/portfolio";

export function ExperienceEducationSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Experience Card */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-colors duration-300 sm:p-8 lg:col-span-7 dark:border-neutral-800 dark:bg-[#141416]">
          <div className="flex items-center gap-3 pb-5 border-b border-neutral-100 dark:border-neutral-800">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                Experience
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Practical IT &amp; technical support experience
              </p>
            </div>
          </div>

          <div className="mt-6">
            {EXPERIENCE_ITEMS.map((item) => (
              <div
                key={item.company}
                className="relative pl-6 border-l border-neutral-200 dark:border-neutral-800"
              >
                <span
                  className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-neutral-950 bg-white dark:border-white dark:bg-neutral-950"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-neutral-950 dark:text-white">
                    {item.company} — {item.role}
                  </h3>
                  <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 text-xs font-medium text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">
                    Department: {item.department}
                  </span>
                </div>

                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {item.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-start gap-2 text-sm text-neutral-600 dark:text-neutral-300"
                    >
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-500 dark:bg-neutral-400"
                        aria-hidden="true"
                      />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education Card */}
        <div
          id="education"
          className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-colors duration-300 sm:p-8 lg:col-span-5 dark:border-neutral-800 dark:bg-[#141416]"
        >
          <div>
            <div className="flex items-center gap-3 pb-5 border-b border-neutral-100 dark:border-neutral-800">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                  Education
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Academic background
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-neutral-950 dark:text-white">
                  {PERSONAL_INFO.university}
                </h3>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
                  {PERSONAL_INFO.faculty}
                </p>
              </div>

              <div className="inline-flex items-center rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-sm font-medium text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100">
                Major: {PERSONAL_INFO.major}
              </div>
            </div>
          </div>

          {/* Typographic HNU emblem echoing the reference screenshot */}
          <div className="mt-8 flex items-center justify-between rounded-xl border border-neutral-200/80 bg-neutral-50/80 px-5 py-4 dark:border-neutral-800 dark:bg-neutral-900/60">
            <div>
              <div className="font-serif text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
                HNU
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                Helwan National University
              </div>
            </div>
            <GraduationCap
              className="h-8 w-8 text-neutral-300 dark:text-neutral-700"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
