import { Mail } from "lucide-react";
import { CONTACT_LINKS, PERSONAL_INFO } from "@/data/portfolio";
import { CopyrightYear } from "./CopyrightYear";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function Footer() {
  const email = CONTACT_LINKS.find((c) => c.type === "email");
  const linkedin = CONTACT_LINKS.find((c) => c.type === "linkedin");
  const github = CONTACT_LINKS.find((c) => c.type === "github");

  return (
    <footer className="mt-auto border-t border-neutral-200 bg-neutral-950 text-neutral-200 dark:border-neutral-800 dark:bg-black">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="font-serif text-xl font-semibold text-white">
              {PERSONAL_INFO.shortName}.
            </div>
            <p className="mt-1 text-sm text-neutral-400">
              {PERSONAL_INFO.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-neutral-300">
            {email && (
              <a
                href={email.href}
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{email.value}</span>
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            )}
            {github && (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-neutral-800 pt-6 text-center text-xs text-neutral-500">
          &copy; <CopyrightYear /> {PERSONAL_INFO.fullName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
