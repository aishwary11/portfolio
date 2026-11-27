import { Section } from '@/components/ui/Section';
import { QUALIFICATIONS } from '@/data/education';

/** Formal qualifications, compact: the dates and the degree are the whole story. */
export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      index={6}
      title={
        <>
          Formal <em>qualifications</em>
        </>
      }
    >
      <ul className="hairline grid border-t lg:grid-cols-2">
        {QUALIFICATIONS.map((qualification) => (
          <li
            key={qualification.degree}
            className="reveal hairline border-b py-7 lg:px-8 lg:first:border-r lg:first:pl-0 lg:last:pr-0"
          >
            <p className="meta">
              <time dateTime={qualification.startedOn}>{qualification.period}</time>
            </p>
            <h3 className="font-display mt-2 text-xl font-bold tracking-[-0.03em]">
              {qualification.degree}
            </h3>
            <p className="text-muted mt-1.5 text-sm">
              {qualification.institution} · {qualification.location}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
