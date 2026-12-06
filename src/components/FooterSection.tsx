import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Globe, Star } from 'lucide-react';
import { LINKS } from '../data/wavefm';
import { AndroidIcon } from './Icons';

interface FooterSectionProps {
  downloadUrl: string;
}

export function FooterSection({ downloadUrl }: FooterSectionProps) {
  return (
    <>
      {/* Final Centered CTA */}
      <section
        className="mx-auto max-w-6xl border-t px-5 py-24 text-center sm:px-8 lg:py-32"
        style={{ borderColor: 'var(--md-outline)' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-2xl"
        >
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-52 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(var(--md-primary-rgb), 0.32), transparent 70%)',
            }}
            aria-hidden="true"
          />

          <p
            className="font-mono-tech mb-4 text-xs tracking-[0.12em]"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            OPEN SOURCE · ZERO STATIC
          </p>

          <h2
            className="heading-tight text-4xl font-extrabold leading-[1.08] sm:text-5xl"
            style={{ color: 'var(--md-on-surface)' }}
          >
            Ready to tune in{' '}
            <span className="font-editorial font-normal">differently</span>
            <span style={{ color: 'var(--md-primary)' }}>?</span>
          </h2>

          <p
            className="mx-auto mt-5 max-w-lg text-base leading-relaxed"
            style={{ color: 'var(--md-on-surface-muted)' }}
          >
            Install the lightweight open-source APK in seconds—no sign-ups, no ads,
            just Indian airwaves and offline FM done right.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3">
            <div className="flex flex-nowrap items-center justify-center gap-2.5 sm:gap-3.5">
              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-full px-4 py-3 text-[13px] font-semibold transition-all hover:scale-[1.015] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)] sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-sm"
                style={{
                  backgroundColor: 'var(--md-btn-solid-bg)',
                  color: 'var(--md-btn-solid-text)',
                }}
              >
                <AndroidIcon className="h-4 w-4" />
                Download APK
              </a>

              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-full border px-4 py-3 text-[13px] font-semibold transition-colors hover:bg-[var(--md-surface-container)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)] sm:gap-2 sm:px-6 sm:py-3.5 sm:text-sm"
                style={{
                  borderColor: 'var(--md-outline-strong)',
                  color: 'var(--md-on-surface)',
                }}
              >
                <Star className="h-4 w-4" />
                Star on GitHub
              </a>
            </div>

            <a
              href={LINKS.webApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all hover:brightness-110 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
              style={{
                backgroundColor: 'var(--md-primary-container)',
                borderColor: 'var(--md-primary-border)',
                color: 'var(--md-primary)',
              }}
            >
              <Globe className="h-4 w-4" />
              Try Web App
              <ArrowUpRight className="h-4 w-4 opacity-80" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* Minimal Editorial Footer */}
      <footer
        className="border-t"
        style={{ borderColor: 'var(--md-outline)' }}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-8 sm:px-8 md:flex-row">
          {/* Left: Wordmark */}
          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-extrabold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)] rounded"
          >
            <span style={{ color: 'var(--md-on-surface)' }}>Wave</span>
            <span style={{ color: 'var(--md-primary)' }}>FM</span>
          </a>

          {/* Center: Links */}
          <nav
            aria-label="Footer Links"
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs sm:text-sm"
            style={{ color: 'var(--md-on-surface-muted)' }}
          >
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--md-on-surface)]"
            >
              GitHub
            </a>
            <span aria-hidden="true" style={{ color: 'var(--md-on-surface-subtle)' }}>
              ·
            </span>
            <a
              href={LINKS.releases}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--md-on-surface)]"
            >
              Releases
            </a>
            <span aria-hidden="true" style={{ color: 'var(--md-on-surface-subtle)' }}>
              ·
            </span>
            <a
              href={LINKS.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--md-on-surface)]"
            >
              Telegram
            </a>
            <span aria-hidden="true" style={{ color: 'var(--md-on-surface-subtle)' }}>
              ·
            </span>
            <a
              href={LINKS.coffee}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--md-on-surface)]"
            >
              Buy me a coffee
            </a>
          </nav>

          {/* Right: Author Credit */}
          <a
            href={LINKS.author}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap shrink-0 text-xs transition-colors hover:text-[var(--md-on-surface)] sm:text-sm"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            Crafted by{' '}
            <span
              className="font-semibold"
              style={{ color: 'var(--md-on-surface)' }}
            >
              IRON7
            </span>
          </a>
        </div>
      </footer>
    </>
  );
}
