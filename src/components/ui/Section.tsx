import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface SectionProps {
  readonly id: string;
  /** Mono label naming the chapter. */
  readonly eyebrow: string;
  /** Chapter ordinal, rendered as `01`, `02`, … */
  readonly index: number;
  readonly title: ReactNode;
  readonly description?: ReactNode;
  readonly children: ReactNode;
  readonly className?: string;
}

/**
 * Shared chapter frame.
 *
 * The header is a rule across the page with the chapter number, label and
 * headline hanging from it — the structure the reference site uses to make a
 * long scroll legible. Every section starts on the same axis; centring would
 * make the reader re-find the line on every screen.
 */
export function Section({
  id,
  eyebrow,
  index,
  title,
  description,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        'deferred-section relative px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28',
        className,
      )}
    >
      <div className="mx-auto max-w-[1400px]">
        <header className="reveal hairline border-t pt-5">
          <div className="grid gap-x-8 gap-y-5 lg:grid-cols-12">
            <p className="eyebrow lg:col-span-3">
              <span className="text-chilli tabular-nums">{String(index).padStart(2, '0')}</span>
              <span aria-hidden="true" className="h-px w-5 bg-current opacity-40" />
              {eyebrow}
            </p>

            <div className="lg:col-span-9">
              <h2 id={`${id}-title`} className="display text-[clamp(2rem,4.5vw,4rem)] text-balance">
                {title}
              </h2>
              {description ? (
                <p className="text-muted mt-5 max-w-2xl text-[0.95rem] leading-relaxed">
                  {description}
                </p>
              ) : null}
            </div>
          </div>
        </header>

        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}
