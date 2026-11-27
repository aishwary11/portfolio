import Image from 'next/image';
import type { ReactNode } from 'react';

interface ChapterBannerProps {
  readonly image: string;
  readonly alt: string;
  readonly chapter: string;
  readonly title: ReactNode;
  readonly caption: string;
  /** Matches the section's `aria-labelledby`. */
  readonly headingId: string;
}

/**
 * A photographic chapter opener.
 *
 * The image runs edge to edge and is uncovered by the page's scroll timeline;
 * the chapter numeral, title and standfirst sit on the image's own shadow so
 * no text ever lands on a busy part of the photograph. It is decorative
 * staging for the chapter, so the image is captioned by content rather than
 * carrying information the copy does not.
 */
export function ChapterBanner({
  image,
  alt,
  chapter,
  title,
  caption,
  headingId,
}: ChapterBannerProps) {
  return (
    <div className="bg-espresso relative isolate h-[56vh] min-h-[360px] w-full overflow-hidden sm:h-[62vh]">
      <Image
        src={image}
        alt={alt}
        fill
        sizes="100vw"
        className="reveal-media -z-10 object-cover opacity-80"
      />
      <div
        aria-hidden="true"
        className="from-espresso via-espresso/60 to-espresso/15 absolute inset-0 -z-10 bg-gradient-to-t"
      />

      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto max-w-[1400px] px-5 pb-9 sm:px-8 sm:pb-12 lg:px-10">
          <p className="eyebrow text-clay">{chapter}</p>
          <h2
            id={headingId}
            className="display text-paper mt-3 max-w-4xl text-[clamp(2rem,4.8vw,4.25rem)]"
          >
            {title}
          </h2>
          <p className="text-paper/60 mt-4 max-w-xl text-sm leading-relaxed">{caption}</p>
        </div>
      </div>
    </div>
  );
}
