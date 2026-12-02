import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

import { StatValue } from '@/components/sections/StatValue';
import { TypingRoles } from '@/components/sections/TypingRoles';
import { CAREER_START, PROFILE, STATS } from '@/data/profile';
import { computeTenure } from '@/lib/tenure';

/**
 * Opening statement.
 *
 * A cinematic photograph rather than a dashboard: the name set as a masthead,
 * the rotating role line beneath it, and only the figures that can be counted
 * straight off the resume. The right-hand side is left to the image — it is the
 * only large picture above the fold and it carries the mood.
 */
export function Hero() {
  const tenure = computeTenure(CAREER_START);

  return (
    <section
      id="top"
      aria-labelledby="hero-name"
      className="bg-espresso text-paper relative isolate flex min-h-dvh flex-col overflow-hidden"
    >
      <Image
        src="/images/hero-coding.jpg"
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="from-espresso via-espresso/85 to-espresso/40 absolute inset-0 -z-10 bg-gradient-to-r"
      />
      <div
        aria-hidden="true"
        className="from-espresso absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t to-transparent"
      />

      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-5 pt-28 pb-6 sm:px-8 sm:pt-32 lg:px-10">
        <div className="text-clay flex items-center justify-between gap-4 font-mono text-[0.625rem] tracking-[0.22em] uppercase">
          <span>Portfolio — 2026</span>
          <span className="hidden sm:block">{PROFILE.location.formatted}</span>
        </div>

        <div className="mt-14 max-w-4xl sm:mt-20">
          <p className="border-paper/20 bg-paper/10 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 font-mono text-[0.625rem] tracking-[0.16em] uppercase backdrop-blur-sm">
            <span aria-hidden="true" className="relative flex size-1.5">
              <span className="bg-mustard absolute inline-flex size-full rounded-full opacity-75 motion-safe:animate-ping" />
              <span className="bg-mustard relative inline-flex size-1.5 rounded-full" />
            </span>
            {PROFILE.availability}
          </p>

          <h1
            id="hero-name"
            className="mt-7 text-[clamp(3.25rem,11vw,8.5rem)] leading-[0.84] font-extrabold tracking-[-0.055em]"
          >
            Aishwary
            <span className="serif text-paper/90 block">Shah</span>
          </h1>

          <div className="mt-6">
            <TypingRoles />
          </div>

          <p className="text-paper mt-6 max-w-xl text-[0.95rem] leading-relaxed">
            {PROFILE.summary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-2.5">
            <a href="#contact" className="btn btn-primary">
              Get in touch
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <a href={PROFILE.resumePath} download className="btn btn-paper">
              <Download aria-hidden="true" className="size-4" />
              Download resume
            </a>
            <span aria-hidden="true" className="bg-paper/20 mx-1 hidden h-6 w-px sm:block" />
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="border-paper/25 text-paper/80 hover:border-paper hover:text-paper grid size-11 place-items-center rounded-full border transition-colors"
            >
              <FaLinkedin aria-hidden="true" className="size-4" />
              <span className="sr-only">LinkedIn profile</span>
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="border-paper/25 text-paper/80 hover:border-paper hover:text-paper grid size-11 place-items-center rounded-full border transition-colors"
            >
              <FaGithub aria-hidden="true" className="size-4" />
              <span className="sr-only">GitHub profile</span>
            </a>
          </div>
        </div>

        <div className="mt-auto pt-16">
          <ul className="border-paper/15 grid grid-cols-2 gap-x-6 gap-y-8 border-t pt-6 sm:grid-cols-4">
            {STATS.map((stat, position) => (
              <li key={stat.label}>
                <p className="display text-paper text-3xl sm:text-4xl">
                  <StatValue value={stat.value} position={position + 1} />
                </p>
                <p className="text-clay mt-2 font-mono text-[0.625rem] tracking-[0.16em] uppercase">
                  {stat.label}
                </p>
                <p className="meta text-clay mt-1 hidden sm:block">{stat.detail}</p>
              </li>
            ))}
          </ul>

          <div className="text-clay mt-8 flex items-center justify-between gap-4 font-mono text-[0.625rem] tracking-[0.2em] uppercase">
            <span className="inline-flex items-center gap-2">
              Scroll
              <ArrowDown aria-hidden="true" className="size-3" />
            </span>
            <span>
              01 — 08 <span className="text-flame mx-2">/</span> {tenure.label}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
