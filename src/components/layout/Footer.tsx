import { ArrowUp, ArrowUpRight, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

import { NAV_LINKS, PROFILE } from '@/data/profile';

/**
 * Closing frame, set on espresso so the page ends inside the same photographic
 * dark it opened in. It carries the wordmark, the two actions a reader is most
 * likely to want, and the full index.
 */
export function Footer() {
  return (
    <footer className="bg-espresso text-paper relative overflow-hidden px-5 pt-16 pb-8 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="border-paper/15 grid gap-12 border-b pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-clay">Aishwary Shah — {PROFILE.location.city}, India</p>
            <p className="mt-5 max-w-xl text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.02] font-extrabold tracking-[-0.045em]">
              Backend systems,
              <br />
              <span className="serif text-clay">built to hold.</span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                <Mail aria-hidden="true" className="size-4" />
                Email
              </a>
              <a href={PROFILE.resumePath} download className="btn btn-paper">
                <Download aria-hidden="true" className="size-4" />
                Resume
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="border-paper/25 text-paper/80 hover:border-paper hover:text-paper grid size-11 place-items-center rounded-full border transition-colors"
              >
                <FaLinkedin aria-hidden="true" className="size-4" />
                <span className="sr-only">LinkedIn profile</span>
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="border-paper/25 text-paper/80 hover:border-paper hover:text-paper grid size-11 place-items-center rounded-full border transition-colors"
              >
                <FaGithub aria-hidden="true" className="size-4" />
                <span className="sr-only">GitHub profile</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-5">
            <nav aria-label="Footer">
              <p className="eyebrow text-clay">Index</p>
              <ul className="mt-4 space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="tap-area text-paper/65 hover:text-paper inline-flex items-center gap-1 text-sm transition-colors"
                    >
                      {link.label}
                      <ArrowUpRight aria-hidden="true" className="text-chilli size-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="eyebrow text-clay">Elsewhere</p>
              <ul className="mt-4 space-y-2">
                <li>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="tap-area text-paper/65 hover:text-paper text-sm transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="tap-area text-paper/65 hover:text-paper text-sm transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="tap-area text-paper/65 hover:text-paper text-sm break-all transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta text-paper/40">
            © {new Date().getFullYear()} {PROFILE.name}. {PROFILE.location.city}, IN.
          </p>
          <a
            href="#top"
            className="tap-area meta text-paper/50 hover:text-paper inline-flex items-center gap-2 transition-colors"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
