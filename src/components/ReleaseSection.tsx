import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { LINKS, type ReleaseInfo } from '../data/wavefm';
import { AndroidIcon } from './Icons';

interface ReleaseSectionProps {
  release: ReleaseInfo;
}

export function ReleaseSection({ release }: ReleaseSectionProps) {
  return (
    <section
      id="releases"
      className="mx-auto max-w-6xl border-t px-5 py-20 sm:px-8 lg:py-28"
      style={{ borderColor: 'var(--md-outline)' }}
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p
            className="font-mono-tech mb-4 text-xs tracking-[0.12em]"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            OPEN-SOURCE DISTRIBUTION
          </p>
          <h2
            className="heading-tight text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-[2.65rem]"
            style={{ color: 'var(--md-on-surface)' }}
          >
            Latest <span className="font-editorial font-normal">release</span>
            <span style={{ color: 'var(--md-primary)' }}>.</span>
          </h2>
        </div>

        <a
          href={LINKS.releases}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 text-sm font-medium transition-colors hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)] rounded-md"
          style={{ color: 'var(--md-on-surface-muted)' }}
        >
          <span>All releases on GitHub</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      {/* Rounded Release Card (26px) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative mt-10 overflow-hidden rounded-[26px] border p-6 sm:p-9 lg:p-10"
        style={{
          backgroundColor: 'var(--md-surface-elevated)',
          borderColor: 'var(--md-outline-strong)',
        }}
      >
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-35 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(var(--md-primary-rgb), 0.32), transparent 70%)',
          }}
          aria-hidden="true"
        />

        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Version, Size, Date, Title, Package ID & Download Button */}
          <div className="lg:col-span-6">
            <div
              className="font-mono-tech flex flex-wrap items-center gap-x-3 gap-y-1 text-xs"
              style={{ color: 'var(--md-on-surface-subtle)' }}
            >
              <span
                className="font-semibold"
                style={{ color: 'var(--md-primary)' }}
              >
                {release.tagName}
              </span>
              <span aria-hidden="true">·</span>
              <span>{release.apkSize}</span>
              <span aria-hidden="true">·</span>
              <span>{release.publishedAt}</span>
            </div>

            <h3
              className="heading-tight mt-4 text-2xl font-bold sm:text-[1.75rem]"
              style={{ color: 'var(--md-on-surface)' }}
            >
              {release.name}
            </h3>

            <p
              className="font-mono-tech mt-3 text-xs"
              style={{ color: 'var(--md-on-surface-muted)' }}
            >
              Android 7.0+ · com.ironic7.wavefm
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={release.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold transition-all hover:scale-[1.015] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
                style={{
                  backgroundColor: 'var(--md-btn-solid-bg)',
                  color: 'var(--md-btn-solid-text)',
                }}
              >
                <AndroidIcon className="h-4 w-4" />
                Download APK
              </a>

              <a
                href={release.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-full border px-5 py-3 text-sm font-medium transition-colors hover:bg-[var(--md-surface-container)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
                style={{
                  borderColor: 'var(--md-outline)',
                  color: 'var(--md-on-surface-muted)',
                }}
              >
                Release notes
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Release Highlights Checkmark List */}
          <div
            className="border-t pt-8 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
            style={{ borderColor: 'var(--md-outline)' }}
          >
            <p
              className="font-mono-tech mb-4 text-xs uppercase tracking-[0.12em]"
              style={{ color: 'var(--md-on-surface-subtle)' }}
            >
              What&apos;s inside
            </p>
            <ul className="space-y-3.5">
              {release.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: 'var(--md-primary-container)',
                      color: 'var(--md-primary)',
                    }}
                    aria-hidden="true"
                  >
                    <Check className="h-3 w-3 stroke-[2.6]" />
                  </span>
                  <span
                    className="text-sm leading-relaxed sm:text-[15px]"
                    style={{ color: 'var(--md-on-surface-muted)' }}
                  >
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
