/** The band repeats this list twice so the loop has no seam. */
const WORDS = [
  'Distributed systems',
  'Event-driven',
  'Apache Kafka',
  'Kubernetes',
  'PostgreSQL',
  'Go',
  'Python',
  'Node.js',
  'Multi-tenant SaaS',
  'RAG',
] as const;

/**
 * A slow band of technology names between the hero and the first chapter.
 *
 * Decorative: it repeats what the skills index states properly, so it is hidden
 * from assistive technology and pauses on hover. The animation is CSS only and
 * stops entirely under `prefers-reduced-motion`.
 */
export function Marquee() {
  return (
    <div aria-hidden="true" className="bg-espresso text-paper overflow-hidden py-4 sm:py-5">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex items-center">
            {WORDS.map((word) => (
              <li key={`${copy}-${word}`} className="flex items-center">
                <span className="display px-6 text-base whitespace-nowrap uppercase sm:text-xl">
                  {word}
                </span>
                <span className="bg-chilli size-1.5 shrink-0 rounded-full" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
