import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="flex min-h-dvh flex-col justify-center px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-[1400px]">
        <p className="eyebrow">
          <span className="text-chilli tabular-nums">404</span>
          <span aria-hidden="true" className="h-px w-5 bg-current opacity-40" />
          Page not found
        </p>
        <h1 className="display mt-6 max-w-3xl text-[clamp(2.5rem,6vw,5rem)]">
          This page <em>does not</em> exist
        </h1>
        <p className="text-muted mt-5 max-w-md text-base leading-relaxed">
          The portfolio is a single page. Head back to the start and use the index to find what you
          were after.
        </p>
        <Link href="/" className="btn btn-primary mt-8">
          Back to the portfolio
        </Link>
      </div>
    </section>
  );
}
