'use client';

import { Menu, X } from 'lucide-react';
import { useRef } from 'react';

import { NAV_LINKS } from '@/data/profile';

const POPOVER_ID = 'primary-navigation';

/**
 * Mobile navigation.
 *
 * Built on the native popover API, so Escape to close, light dismissal, top-layer
 * stacking and the invoker's expanded state all come from the platform. The only
 * behaviour added here is closing on navigate, which popovers do not do.
 */
export function MobileNav() {
  const menu = useRef<HTMLDivElement>(null);

  return (
    <>
      <button
        type="button"
        popoverTarget={POPOVER_ID}
        className="hairline text-muted hover:text-chilli grid size-10 place-items-center rounded-full border transition-colors lg:hidden"
      >
        <Menu aria-hidden="true" className="size-4" />
        <span className="sr-only">Open navigation</span>
      </button>

      <div ref={menu} id={POPOVER_ID} popover="auto" className="nav-popover lg:hidden">
        <div className="flex items-center justify-between px-2 pt-1 pb-3">
          <span className="eyebrow">Index</span>
          <button
            type="button"
            popoverTarget={POPOVER_ID}
            popoverTargetAction="hide"
            className="tap-area text-muted hover:text-chilli grid size-9 place-items-center rounded-full"
          >
            <X aria-hidden="true" className="size-4" />
            <span className="sr-only">Close navigation</span>
          </button>
        </div>

        <ul className="hairline border-t">
          {NAV_LINKS.map((link, index) => (
            <li key={link.href} className="hairline border-b">
              <a
                href={link.href}
                onClick={() => menu.current?.hidePopover()}
                className="tap-area flex items-baseline gap-3 px-2 py-3"
              >
                <span className="text-chilli font-mono text-[0.625rem] tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-lg font-bold tracking-[-0.03em]">
                  {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
