import {
  ArrowUpRight,
  BarChart3,
  Bot,
  Database,
  FolderKanban,
  Gamepad2,
  Layers,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  PERSONAL_INFO,
  SECONDARY_PROJECTS,
} from "@/data/portfolio";
import { GitHubIcon } from "./SocialIcons";

function SecondaryIcon({ name }: { name: "chart" | "bot" | "gamepad" }) {
  switch (name) {
    case "chart":
      return <BarChart3 className="h-6 w-6" aria-hidden="true" />;
    case "bot":
      return <Bot className="h-6 w-6" aria-hidden="true" />;
    case "gamepad":
      return <Gamepad2 className="h-6 w-6" aria-hidden="true" />;
  }
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8"
    >
      {/* Section Header matching reference screenshot */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 shrink-0">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-900 dark:border-neutral-800 dark:bg-[#141416] dark:text-neutral-100">
            <FolderKanban className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
            Featured Projects
          </h2>
        </div>
        <div
          className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800"
          aria-hidden="true"
        />
      </div>

      {/* Featured Projects (Highest Visual Priority) */}
      <div className="mt-8 space-y-8">
        {FEATURED_PROJECTS.map((project) => (
          <article
            key={project.number}
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-all duration-200 hover:border-neutral-400 sm:p-8 dark:border-neutral-800 dark:bg-[#141416] dark:hover:border-neutral-600"
          >
            <div className="flex flex-col gap-6">
              {/* Top Meta & Title */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center rounded-full bg-neutral-950 px-3 py-0.5 font-mono text-xs font-medium text-white dark:bg-white dark:text-neutral-950">
                      PROJECT {project.number}
                    </span>
                    <span className="text-xs font-medium tracking-wide text-neutral-500 dark:text-neutral-400">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold tracking-tight text-neutral-950 sm:text-[1.75rem] dark:text-white">
                    {project.title}
                  </h3>
                </div>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs font-medium text-neutral-900 transition-colors duration-200 hover:border-neutral-950 hover:bg-neutral-950 hover:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-white dark:hover:bg-white dark:hover:text-neutral-950"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>View GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <p className="max-w-3xl text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
                {project.description}
              </p>

              {/* Verified Numerical Stat Cards for Project 01 */}
              {project.stats && (
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Verified Results
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {project.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl border border-neutral-200 bg-neutral-50/80 p-4 dark:border-neutral-800 dark:bg-neutral-900/70"
                      >
                        <div className="font-serif text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
                          {stat.value}
                        </div>
                        <div className="mt-1 text-xs font-medium text-neutral-600 dark:text-neutral-400">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Database Architecture Highlights for Project 02 */}
              {project.architectureHighlights && (
                <div>
                  <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    <Database className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>System &amp; Database Architecture</span>
                  </p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {project.architectureHighlights.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-neutral-200 bg-neutral-50/80 p-4 dark:border-neutral-800 dark:bg-neutral-900/70"
                      >
                        <div className="text-xs font-semibold uppercase tracking-wide text-neutral-900 dark:text-neutral-100">
                          {item.label}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Features & Technologies */}
              <div className="grid gap-6 border-t border-neutral-100 pt-5 lg:grid-cols-12 dark:border-neutral-800">
                <div className="lg:col-span-7">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Key Features
                  </h4>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-neutral-700 dark:text-neutral-300"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-900 dark:bg-neutral-200"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Technologies
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-800 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Secondary Projects (Visually smaller cards matching reference grid) */}
      <div className="mt-10">
        <div className="mb-5 flex items-center gap-2.5">
          <Layers
            className="h-4 w-4 text-neutral-500 dark:text-neutral-400"
            aria-hidden="true"
          />
          <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
            Other Projects
          </h3>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {SECONDARY_PROJECTS.map((project) => (
            <article
              key={project.title}
              className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-400 dark:border-neutral-800 dark:bg-[#141416] dark:hover:border-neutral-600"
            >
              <div>
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100">
                  <SecondaryIcon name={project.iconName} />
                </div>
                <h4 className="font-serif text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">
                  {project.title}
                </h4>
                <p className="mt-0.5 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-neutral-100 pt-4 dark:border-neutral-800">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[11px] font-medium text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
