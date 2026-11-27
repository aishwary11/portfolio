import { Section } from '@/components/ui/Section';
import { ACHIEVEMENTS } from '@/data/achievements';

/**
 * Impact, stated as four claims on a ruled grid.
 *
 * No icons and no cards: at this size the badge, the title and the sentence are
 * enough, and a photograph-free grid lets the measured figure carry the weight.
 */
export function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Impact"
      index={5}
      title={
        <>
          Results the resume can <em>defend</em>
        </>
      }
      description="One measured figure, the leadership scope, and the platform work behind them — all sourced from the resume."
    >
      <ul className="hairline grid border-t border-l sm:grid-cols-2">
        {ACHIEVEMENTS.map((achievement) => (
          <li
            key={achievement.title}
            className="reveal hairline border-r border-b p-6 sm:p-8 lg:p-10"
          >
            <p className="eyebrow">
              <span aria-hidden="true" className="bg-chilli size-1.5 rounded-full" />
              {achievement.badge}
            </p>
            <h3 className="font-display mt-6 text-[clamp(1.4rem,2.4vw,2rem)] font-extrabold tracking-[-0.04em]">
              {achievement.title}
            </h3>
            <p className="text-muted mt-3 max-w-md text-sm leading-relaxed">
              {achievement.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
