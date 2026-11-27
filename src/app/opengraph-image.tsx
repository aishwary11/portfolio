import { ImageResponse } from 'next/og';

import { CAREER_START, PROFILE } from '@/data/profile';
import { computeTenure } from '@/lib/tenure';

export const alt = `${PROFILE.name} — ${PROFILE.title} and Backend Architect`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Social preview card, generated at build time.
 *
 * The same three ingredients as the masthead — paper ground, oversized name, a
 * single red rule — so a link preview and the page read as one design.
 *
 * Satori is not a browser: it requires an explicit `display` on any element with
 * more than one child, and adjacent text nodes count. Every string below is
 * therefore built as a single interpolated child.
 */
export default function OpengraphImage() {
  const tenure = computeTenure(CAREER_START);
  const credentials = [tenure.label, 'Go · Node.js · Python', 'Kafka · PostgreSQL', 'Kubernetes'];

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#f6efe6',
        color: '#16100a',
        padding: 72,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: '#c8102e' }} />
        <div style={{ fontSize: 20, letterSpacing: 4, color: '#7a6350' }}>
          {`PORTFOLIO — 2026 · ${PROFILE.location.city.toUpperCase()}`}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          {PROFILE.name}
        </div>
        <div style={{ fontSize: 34, marginTop: 18, color: '#6b5745' }}>
          {`${PROFILE.title} · Backend Architect`}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 40,
          borderTop: '1px solid rgba(22,16,10,0.18)',
          paddingTop: 28,
          color: '#6b5745',
          fontSize: 23,
        }}
      >
        {credentials.map((credential) => (
          <div key={credential}>{credential}</div>
        ))}
      </div>
    </div>,
    size,
  );
}
