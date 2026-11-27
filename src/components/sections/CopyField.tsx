'use client';

import { Check, Copy } from 'lucide-react';
import type { ReactNode } from 'react';

import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';

interface CopyFieldProps {
  readonly label: string;
  /** Shown to the reader, and the text placed on the clipboard. */
  readonly value: string;
  /** Where the value itself links to, e.g. `mailto:` or `tel:`. */
  readonly href: string;
  /**
   * A rendered glyph, not a component reference — component functions cannot
   * cross the server/client boundary, but the elements they produce can.
   */
  readonly icon: ReactNode;
}

/**
 * A contact detail that can be opened or copied.
 *
 * Two actions, kept separate: the value is a link for people who want their mail
 * client, and the button copies for everyone who does not. The field is styled
 * for the espresso panel it lives on, so it takes an explicit paper palette
 * rather than the page-wide light/dark tokens.
 */
export function CopyField({ label, value, href, icon }: CopyFieldProps) {
  const { copied, copy } = useCopyToClipboard();

  return (
    <div className="border-paper/15 flex items-center gap-3 border-b py-4">
      <span aria-hidden="true" className="text-clay shrink-0">
        {icon}
      </span>

      {/* Label and value are one target, so the link clears the 44px minimum
          without having to hit the address exactly. */}
      <a href={href} className="tap-area group min-w-0 flex-1">
        <span className="eyebrow text-clay">{label}</span>
        <span className="text-paper group-hover:text-chilli mt-1 block truncate font-mono text-sm transition-colors">
          {value}
        </span>
      </a>

      <button
        type="button"
        onClick={() => copy(value)}
        className="border-paper/20 text-paper/60 hover:border-paper/60 hover:text-paper grid size-10 shrink-0 place-items-center rounded-full border transition-colors"
      >
        {copied ? (
          <Check aria-hidden="true" className="text-mustard size-4" />
        ) : (
          <Copy aria-hidden="true" className="size-4" />
        )}
        {/* The label changes so the state is announced, not just shown. */}
        <span className="sr-only" aria-live="polite">
          {copied ? `${label} copied` : `Copy ${label.toLowerCase()}`}
        </span>
      </button>
    </div>
  );
}
