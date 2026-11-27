import { Download } from 'lucide-react';

import { MobileNav } from '@/components/layout/MobileNav';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { NAV_LINKS, PROFILE } from '@/data/profile';

/**
 * Floating site header.
 *
 * A paper capsule rather than a full-width bar: it keeps its contrast over the
 * photographic hero and over every paper chapter without a scroll listener,
 * which is what lets this stay a Server Component. Only the theme switch and
 * the mobile menu ship JavaScript.
 */
export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Primary"
        className="hairline bg-paper/85 dark:bg-espresso/80 mx-auto flex h-14 max-w-[1400px] items-center gap-3 rounded-full border px-2.5 backdrop-blur-xl sm:px-3"
      >
        <a href="#top" className="tap flex items-center gap-2.5 rounded-full pr-2 pl-1.5">
          <span aria-hidden="true" className="bg-chilli size-2 rounded-full" />
          <span className="font-display text-[0.8125rem] font-extrabold tracking-[-0.03em]">
            {PROFILE.name}
          </span>
          <span className="sr-only">Back to top</span>
        </a>

        <ul className="mx-auto hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="tap-area text-muted hover:text-chilli font-mono text-[0.625rem] tracking-[0.18em] uppercase transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <a
            href={PROFILE.resumePath}
            download
            className="btn btn-primary hidden !px-4 !py-2.5 !text-[0.6875rem] sm:inline-flex"
          >
            <Download aria-hidden="true" className="size-3.5" />
            Resume
          </a>
          <ThemeToggle />
          <MobileNav />
        </div>
      </nav>
    </header>
  );
}
