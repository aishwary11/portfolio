'use client';

import { useMounted } from '@/hooks/useMounted';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useTypewriter } from '@/hooks/useTypewriter';
import { ROTATING_ROLES } from '@/data/profile';

/**
 * Cycles the role line beneath the name.
 *
 * Server-rendered output is the first role in full, and the animation only takes
 * over once mounted — so the line is never blank, never mismatched on hydration,
 * and reads correctly with JavaScript disabled. It is set in serif italic as a
 * counterpoint to the grotesque name.
 */
export function TypingRoles() {
  const mounted = useMounted();
  const prefersReducedMotion = usePrefersReducedMotion();
  const role = useTypewriter(ROTATING_ROLES, { disabled: !mounted || prefersReducedMotion });

  return (
    <p
      className="serif text-clay flex min-h-8 items-center text-xl sm:text-2xl"
      /* The value changes on a timer; announcing every character would be noise. */
      aria-live="off"
    >
      {role}
      <span
        aria-hidden="true"
        className="bg-chilli ml-1 inline-block h-[1.05em] w-0.5 motion-safe:animate-[caret-blink_1.1s_steps(1,end)_infinite]"
      />
      <span className="sr-only">{ROTATING_ROLES.join(', ')}</span>
    </p>
  );
}
