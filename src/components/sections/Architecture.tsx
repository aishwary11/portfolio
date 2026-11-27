import { PlatformDimensions } from '@/components/sections/PlatformDimensions';
import { ChapterBanner } from '@/components/ui/ChapterBanner';
import { ARCHITECTURE_PILLARS } from '@/data/architecture';

/**
 * The chapter that answers "what does this person actually do".
 *
 * It opens on a photograph and the chapter title, then states the same four
 * themes the roles below are evidence for. Numbered rows instead of cards: the
 * content is a list of disciplines, and a rule between rows lets the eye run
 * down the left edge instead of hopping between boxes.
 */
export function Architecture() {
  return (
    <section
      id="architecture"
      aria-labelledby="architecture-title"
      className="deferred-section relative"
    >
      <ChapterBanner
        image="/images/code-monitor.jpg"
        alt="Lines of code glowing on a monitor in an otherwise dark room"
        chapter="Chapter 02 — Architecture"
        title={
          <>
            Systems that <em>hold</em> under pressure
          </>
        }
        caption="The four problems I keep being brought in to solve — the same patterns applied across lending, broking and risk platforms."
        headingId="architecture-title"
      />

      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3">
            <p className="eyebrow">
              <span className="text-flame tabular-nums">02</span>
              <span aria-hidden="true" className="h-px w-5 bg-current opacity-40" />
              The pillars
            </p>
            <p className="text-muted mt-4 max-w-xs text-sm leading-relaxed">
              Each theme is drawn from the roles that follow. Nothing here is a capability the
              resume does not evidence.
            </p>
          </div>

          <ol className="hairline border-t lg:col-span-9">
            {ARCHITECTURE_PILLARS.map((pillar, index) => (
              <li
                key={pillar.title}
                className="reveal hairline grid gap-3 border-b py-7 sm:gap-4 lg:grid-cols-12"
              >
                <div className="lg:col-span-1">
                  <span className="text-flame font-mono text-[0.625rem] tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="lg:col-span-11">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
                    <h3 className="font-display text-[1.35rem] font-bold tracking-[-0.035em] sm:text-2xl">
                      {pillar.title}
                    </h3>
                    <span className="eyebrow">{pillar.subtitle}</span>
                  </div>

                  <p className="text-muted mt-3 max-w-2xl text-sm leading-relaxed sm:text-[0.95rem]">
                    {pillar.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {pillar.tags.map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16">
          <PlatformDimensions />
        </div>
      </div>
    </section>
  );
}
