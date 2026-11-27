import { Section } from '@/components/ui/Section';
import { SKILL_CATEGORIES, SKILL_COUNT } from '@/data/skills';

/**
 * The stack as an index rather than a wall of cards.
 *
 * Fourteen categories is a quantity a reader scans faster than they can operate
 * a filter, and an index keeps every tool in the page for search engines and for
 * Ctrl+F. Glyphs stay monochrome so the rows read as typography, not as badges.
 */
export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Stack"
      index={3}
      title={
        <>
          The tools, <em>indexed</em>
        </>
      }
      description={`${SKILL_COUNT} technologies across ${SKILL_CATEGORIES.length} categories, grouped the way the resume lists them.`}
    >
      <ul className="hairline border-t">
        {SKILL_CATEGORIES.map((category, index) => (
          <li
            key={category.category}
            className="reveal hairline grid gap-3 border-b py-6 lg:grid-cols-12 lg:gap-8"
          >
            <div className="flex items-baseline gap-3 lg:col-span-4">
              <span className="text-chilli font-mono text-[0.625rem] tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-base font-bold tracking-[-0.03em] sm:text-lg">
                {category.category}
              </h3>
            </div>

            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 lg:col-span-8">
              {category.items.map((item) => (
                <li
                  key={item.name}
                  className="text-muted flex items-center gap-1.5 text-[0.8125rem]"
                >
                  {item.icon ? (
                    <item.icon aria-hidden="true" size={11} className="shrink-0 opacity-55" />
                  ) : (
                    <span aria-hidden="true" className="bg-clay size-1 shrink-0 rounded-full" />
                  )}
                  {item.name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
