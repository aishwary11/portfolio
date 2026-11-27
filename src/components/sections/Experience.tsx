import { ChevronDown, Info } from 'lucide-react';

import { Tag } from '@/components/ui/Tag';
import { Section } from '@/components/ui/Section';
import { ROLES } from '@/data/experience';

/**
 * Career history as an editorial log.
 *
 * The year is the first thing in the row, set large, so the progression is read
 * before any job title. Responsibilities stay one click away, reproduced from
 * the resume, so the section can be scanned in full or read in depth.
 */
export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Career"
      index={4}
      title={
        <>
          Eight roles, <em>newest</em> first
        </>
      }
      description="Responsibilities are reproduced from the resume, so the page and the PDF cannot drift apart."
    >
      <ol className="hairline border-t">
        {ROLES.map((role) => (
          <li
            key={`${role.company}-${role.startedOn}`}
            className="reveal hairline grid gap-5 border-b py-9 lg:grid-cols-12 lg:gap-8"
          >
            <div className="lg:col-span-3">
              <p className="text-body font-display text-2xl font-extrabold tracking-[-0.045em]">
                {role.startedOn.slice(0, 4)}
                <span aria-hidden="true" className="text-clay">
                  —
                </span>
                {role.endedOn ? role.endedOn.slice(0, 4) : 'now'}
              </p>
              <p className="meta mt-1.5">
                <time dateTime={role.startedOn}>{role.period}</time>
              </p>
              <p className="meta mt-0.5">{role.location}</p>
            </div>

            <div className="min-w-0 lg:col-span-9">
              <h3 className="font-display text-[clamp(1.35rem,2.4vw,2rem)] font-bold tracking-[-0.04em]">
                {role.title}
              </h3>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="font-display text-chilli text-sm font-semibold">
                  {role.company}
                </span>
                <span className="chip">{role.domain}</span>
              </p>

              {role.note ? (
                <p className="text-body border-mustard/40 bg-mustard/10 mt-5 flex items-start gap-2.5 rounded-xs border px-3 py-2.5 text-xs leading-relaxed">
                  <Info aria-hidden="true" className="text-mustard mt-0.5 size-3.5 shrink-0" />
                  {role.note}
                </p>
              ) : null}

              {role.focus ? (
                <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {role.focus.map((item) => (
                    <li
                      key={item}
                      className="text-muted flex items-start gap-2.5 text-[0.8125rem] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="bg-chilli mt-2 size-1 shrink-0 rounded-full"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}

              <details className="group hairline mt-6 border-t pt-4">
                <summary className="hover:text-chilli flex items-center justify-between gap-4 text-sm font-semibold transition-colors">
                  <span>
                    Responsibilities
                    <span className="meta ml-2 tabular-nums">{role.highlights.length}</span>
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className="text-muted size-4 shrink-0 transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>

                <ul className="mt-4 space-y-3">
                  {role.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="text-muted max-w-2xl text-[0.8125rem] leading-relaxed"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </details>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {role.stack.map((tech) => (
                  <Tag key={tech} label={tech} />
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
