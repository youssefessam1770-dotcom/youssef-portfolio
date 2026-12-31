import { ArrowUpRight, Mail } from "lucide-react";
import { CONTACT_LINKS } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

function ContactIcon({ type }: { type: "email" | "linkedin" | "github" }) {
  switch (type) {
    case "email":
      return <Mail className="h-5 w-5" aria-hidden="true" />;
    case "linkedin":
      return <LinkedInIcon className="h-5 w-5" />;
    case "github":
      return <GitHubIcon className="h-5 w-5" />;
  }
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-6 transition-colors duration-300 sm:p-10 dark:border-neutral-800 dark:bg-[#141416]">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            Let&apos;s Connect.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
            Open to Data Science, Data Analytics, Data Engineering, and IT
            Support opportunities, internships, and collaborative projects.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {CONTACT_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.type === "email" ? undefined : "_blank"}
              rel={item.type === "email" ? undefined : "noopener noreferrer"}
              className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-950 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-400"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-900 transition-colors group-hover:bg-neutral-950 group-hover:text-white dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:group-hover:bg-white dark:group-hover:text-neutral-950">
                  <ContactIcon type={item.type} />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-neutral-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-950 dark:group-hover:text-white"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  {item.label}
                </div>
                <div className="mt-1 truncate text-sm font-medium text-neutral-950 dark:text-white">
                  {item.value}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
