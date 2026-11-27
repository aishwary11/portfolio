import type { IconComponent } from '@/types/resume';

interface TagProps {
  readonly label: string;
  readonly icon?: IconComponent | null;
}

/**
 * Technology chip used by the experience entries.
 *
 * Brand glyphs stay monochrome: the page's palette is warm and editorial, and a
 * row of saturated brand colours would fight the photography. The glyph earns
 * its place as recognition, not as colour.
 */
export function Tag({ label, icon: Icon }: TagProps) {
  return (
    <li className="chip">
      {Icon ? <Icon aria-hidden="true" size={10} className="shrink-0 opacity-60" /> : null}
      {label}
    </li>
  );
}
