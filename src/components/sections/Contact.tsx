import Image from 'next/image';
import { ArrowUpRight, Download, Mail, MapPin, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

import { CopyField } from '@/components/sections/CopyField';
import { PROFILE } from '@/data/profile';

const PROFILES = [
  { label: 'LinkedIn', href: PROFILE.links.linkedin, icon: FaLinkedin },
  { label: 'GitHub', href: PROFILE.links.github, icon: FaGithub },
] as const;

/**
 * The closing chapter.
 *
 * Set on espresso with a photograph of the city underneath: the page opens on a
 * dark photographic frame and closes on one, so the cream chapters in between
 * read as the body of the story rather than the whole of it.
 */
export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="deferred-section bg-espresso text-paper relative isolate overflow-hidden"
    >
      <Image
        src="/images/mumbai.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-20"
      />
      <div
        aria-hidden="true"
        className="from-espresso via-espresso/85 to-espresso absolute inset-0 -z-10 bg-gradient-to-b"
      />

      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <p className="eyebrow text-clay">
          <span className="text-chilli tabular-nums">07</span>
          <span aria-hidden="true" className="h-px w-5 bg-current opacity-40" />
          Contact
        </p>

        <h2 id="contact-title" className="display mt-6 max-w-4xl text-[clamp(2.5rem,6.5vw,5.5rem)]">
          Let’s build something <em className="text-clay">that lasts</em>.
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <CopyField
              label="Email"
              value={PROFILE.email}
              href={`mailto:${PROFILE.email}`}
              icon={<Mail size={17} />}
            />
            <CopyField
              label="Phone"
              value={PROFILE.phone}
              href={`tel:${PROFILE.phoneHref}`}
              icon={<Phone size={17} />}
            />

            <p className="text-paper/60 mt-6 flex items-start gap-2.5 text-sm leading-relaxed">
              <MapPin aria-hidden="true" className="text-clay mt-0.5 size-4 shrink-0" />
              <span>
                {PROFILE.location.formatted}
                <br />
                {PROFILE.availability}.
              </span>
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                <Mail aria-hidden="true" className="size-4" />
                Email me
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
              <a href={PROFILE.resumePath} download className="btn btn-paper">
                <Download aria-hidden="true" className="size-4" />
                Download resume
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="eyebrow text-clay">Elsewhere</p>
            <ul className="border-paper/15 mt-4 border-t">
              {PROFILES.map((profile) => (
                <li key={profile.label}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group border-paper/15 text-paper/75 hover:text-paper flex items-center gap-3 border-b py-4 text-sm font-medium transition-colors"
                  >
                    <profile.icon aria-hidden="true" className="text-clay size-4 shrink-0" />
                    {profile.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="text-paper/40 ml-auto size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={PROFILE.resumePath}
                  download
                  className="group border-paper/15 text-paper/75 hover:text-paper flex items-center gap-3 border-b py-4 text-sm font-medium transition-colors"
                >
                  <Download aria-hidden="true" className="text-clay size-4 shrink-0" />
                  Resume — PDF
                  <ArrowUpRight
                    aria-hidden="true"
                    className="text-paper/40 ml-auto size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
            </ul>

            <p className="meta text-paper/40 mt-6">
              {PROFILE.location.city}, India · usually replies within a day
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
