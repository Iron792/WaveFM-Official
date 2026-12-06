import React from 'react';
import { motion } from 'motion/react';
import { Code2, RadioTower, Zap } from 'lucide-react';
import { WHY_WAVEFM } from '../data/wavefm';

const ICONS = [Code2, RadioTower, Zap];

export function WhySection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl border-t px-5 py-20 sm:px-8 lg:py-28"
      style={{ borderColor: 'var(--md-outline)' }}
    >
      <div className="max-w-2xl">
        <p
          className="font-mono-tech mb-4 text-xs tracking-[0.12em]"
          style={{ color: 'var(--md-on-surface-subtle)' }}
        >
          BUILT DIFFERENTLY
        </p>
        <h2
          className="heading-tight text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-[2.65rem]"
          style={{ color: 'var(--md-on-surface)' }}
        >
          Why <span className="font-editorial font-normal">WaveFM</span>
          <span style={{ color: 'var(--md-primary)' }}>.</span>
        </h2>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
        {WHY_WAVEFM.map((item, idx) => {
          const Icon = ICONS[idx] || Code2;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border-t pt-7"
              style={{ borderColor: 'var(--md-outline-strong)' }}
            >
              <div
                className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border"
                style={{
                  backgroundColor: 'var(--md-surface-container)',
                  borderColor: 'var(--md-outline)',
                  color: 'var(--md-primary)',
                }}
              >
                <Icon className="h-4.5 w-4.5" />
              </div>

              <h3
                className="text-lg font-bold tracking-tight"
                style={{ color: 'var(--md-on-surface)' }}
              >
                {item.title}
              </h3>

              <p
                className="mt-3 text-sm leading-relaxed sm:text-[15px]"
                style={{ color: 'var(--md-on-surface-muted)' }}
              >
                {item.description}
              </p>

              <p
                className="font-mono-tech mt-5 text-xs"
                style={{ color: 'var(--md-on-surface-subtle)' }}
              >
                {item.meta}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
