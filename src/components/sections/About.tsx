import Image from 'next/image';

import { Section } from '@/components/ui/Section';
import { ROLES } from '@/data/experience';
import { CAREER_START, PROFILE } from '@/data/profile';
import { computeTenure } from '@/lib/tenure';

/**
 * Domains, in the order they were first worked in, with the number of roles
 * spent in each. Derived from `ROLES` rather than restated, so it cannot drift.
 */
function domainBreakdown() {
  const counts = new Map<string, number>();
  // Reversed so the list reads chronologically, oldest domain first.
  for (const role of [...ROLES].reverse()) {
    counts.set(role.domain, (counts.get(role.domain) ?? 0) + 1);
  }
  return [...counts].map(([domain, roles]) => ({ domain, roles }));
}

/**
 * The person behind the timeline: a statement, a photograph of the working
 * environment rather than a headshot, and the sectors as an index. The figures
 * in the caption are computed, never written down.
 */
export function About() {
  const domains = domainBreakdown();
  const tenure = computeTenure(CAREER_START);

  return (
    <Section
      id="about"
      eyebrow="The engineer"
      index={1}
      title={
        <>
          Backend architecture for <em>regulated</em>, high-volume platforms
        </>
      }
      description="Fintech, BFSI and healthcare systems where correctness, tenancy and throughput are not optional."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="reveal lg:col-span-7">
          <p className="text-body text-[1.0625rem] leading-relaxed sm:text-lg">{PROFILE.summary}</p>
          <p className="text-muted mt-5 text-[0.95rem] leading-relaxed">
            {PROFILE.summaryExtended}
          </p>

          <dl className="hairline mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t pt-6 sm:grid-cols-3">
            <div>
              <dt className="eyebrow">Role</dt>
              <dd className="font-display mt-2 text-sm font-bold tracking-tight">Technical Lead</dd>
            </div>
            <div>
              <dt className="eyebrow">Experience</dt>
              <dd className="font-display mt-2 text-sm font-bold tracking-tight">{tenure.label}</dd>
            </div>
            <div>
              <dt className="eyebrow">Based in</dt>
              <dd className="font-display mt-2 text-sm font-bold tracking-tight">
                {PROFILE.location.city}, India
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Languages</dt>
              <dd className="font-display mt-2 text-sm font-bold tracking-tight">
                Go · Node.js · Python
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Platform</dt>
              <dd className="font-display mt-2 text-sm font-bold tracking-tight">
                Kubernetes · Kafka
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Focus</dt>
              <dd className="font-display mt-2 text-sm font-bold tracking-tight">
                Distributed systems
              </dd>
            </div>
          </dl>
        </div>

        <figure className="reveal lg:col-span-5">
          <div className="bg-espresso-raised relative aspect-4/5 w-full overflow-hidden">
            <Image
              src="/images/workspace.jpg"
              alt="A dark walnut desk with a laptop, keyboard and notebook, lit by warm low light"
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="meta mt-3 flex items-baseline justify-between gap-4">
            <span>Studio — Mumbai</span>
            <span>{tenure.precise}</span>
          </figcaption>
        </figure>
      </div>

      <div className="mt-14">
        <p className="eyebrow">Sectors handled</p>
        <ul className="hairline mt-4 border-t">
          {domains.map((entry) => (
            <li
              key={entry.domain}
              className="reveal hairline flex items-baseline justify-between gap-6 border-b py-4"
            >
              <span className="font-display text-lg font-bold tracking-[-0.03em] sm:text-xl">
                {entry.domain}
              </span>
              <span className="meta shrink-0">
                {entry.roles} {entry.roles === 1 ? 'role' : 'roles'}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
