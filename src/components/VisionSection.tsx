import React from 'react';
import { motion } from 'motion/react';

export function VisionSection() {
  return (
    <section
      id="vision"
      className="mx-auto max-w-6xl border-t px-5 py-20 sm:px-8 lg:py-28"
      style={{ borderColor: 'var(--md-outline)' }}
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <p
            className="font-mono-tech mb-4 text-xs tracking-[0.12em]"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            MANIFESTO
          </p>
          <h2
            className="heading-tight text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-[2.65rem]"
            style={{ color: 'var(--md-on-surface)' }}
          >
            Radio without{' '}
            <span className="font-editorial font-normal">the clutter</span>
            <span style={{ color: 'var(--md-primary)' }}>.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 lg:col-span-7"
        >
          <p
            className="text-lg leading-relaxed sm:text-xl"
            style={{ color: 'var(--md-on-surface)' }}
          >
            Most radio apps on Android have turned a simple pleasure into an obstacle
            course—full-screen ad interstitials before a single note plays, mandatory
            accounts, 80 MB downloads, and bloated social feeds nobody asked for.
          </p>

          <p
            className="text-base leading-relaxed"
            style={{ color: 'var(--md-on-surface-muted)' }}
          >
            WaveFM strips listening back to what matters. Written natively in Kotlin
            with Jetpack Compose and Media3, it launches instantaneously, glides across
            frequencies at 120Hz, respects your battery on true AMOLED black surfaces,
            and lets you switch effortlessly between online Indian broadcasts and
            offline 3.5mm FM hardware reception.
          </p>

          <div
            className="grid grid-cols-3 gap-6 border-t pt-6"
            style={{ borderColor: 'var(--md-outline)' }}
          >
            <div>
              <p
                className="font-mono-tech text-2xl font-semibold sm:text-3xl"
                style={{ color: 'var(--md-on-surface)' }}
              >
                0
              </p>
              <p
                className="mt-1 text-xs sm:text-sm"
                style={{ color: 'var(--md-on-surface-subtle)' }}
              >
                Ads or trackers
              </p>
            </div>
            <div>
              <p
                className="font-mono-tech text-2xl font-semibold sm:text-3xl"
                style={{ color: 'var(--md-on-surface)' }}
              >
                28+8
              </p>
              <p
                className="mt-1 text-xs sm:text-sm"
                style={{ color: 'var(--md-on-surface-subtle)' }}
              >
                States &amp; UTs indexed
              </p>
            </div>
            <div>
              <p
                className="font-mono-tech text-2xl font-semibold sm:text-3xl"
                style={{ color: 'var(--md-on-surface)' }}
              >
                144Hz
              </p>
              <p
                className="mt-1 text-xs sm:text-sm"
                style={{ color: 'var(--md-on-surface-subtle)' }}
              >
                Native Compose UI
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
