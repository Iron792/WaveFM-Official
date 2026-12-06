import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS, LINKS } from '../data/wavefm';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="mx-auto max-w-6xl border-t px-5 py-20 sm:px-8 lg:py-28"
      style={{ borderColor: 'var(--md-outline)' }}
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Sticky Heading */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p
              className="font-mono-tech mb-4 text-xs tracking-[0.12em]"
              style={{ color: 'var(--md-on-surface-subtle)' }}
            >
              FAQ
            </p>
            <h2
              className="heading-tight text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-[2.65rem]"
              style={{ color: 'var(--md-on-surface)' }}
            >
              Questions,{' '}
              <span className="font-editorial font-normal">answered</span>
              <span style={{ color: 'var(--md-primary)' }}>.</span>
            </h2>
            <p
              className="mt-4 max-w-sm text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--md-on-surface-muted)' }}
            >
              Need help with a specific device or station stream? Open an issue on{' '}
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[var(--md-outline-strong)] underline-offset-4 transition-colors hover:text-[var(--md-primary)]"
                style={{ color: 'var(--md-on-surface)' }}
              >
                GitHub
              </a>{' '}
              or reach out on{' '}
              <a
                href={LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[var(--md-outline-strong)] underline-offset-4 transition-colors hover:text-[var(--md-primary)]"
                style={{ color: 'var(--md-on-surface)' }}
              >
                Telegram
              </a>
              .
            </p>
          </div>
        </div>

        {/* Right: Expandable Accordion */}
        <div className="lg:col-span-7">
          <div
            className="divide-y border-y"
            style={{ borderColor: 'var(--md-outline)' }}
          >
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  style={{ borderColor: 'var(--md-outline)' }}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    id={`faq-trigger-${item.id}`}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)] rounded-lg"
                  >
                    <span
                      className="text-base font-semibold tracking-tight sm:text-lg"
                      style={{ color: 'var(--md-on-surface)' }}
                    >
                      {item.question}
                    </span>
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors"
                      style={{
                        borderColor: isOpen
                          ? 'var(--md-primary-border)'
                          : 'var(--md-outline)',
                        backgroundColor: isOpen
                          ? 'var(--md-primary-container)'
                          : 'transparent',
                        color: isOpen
                          ? 'var(--md-primary)'
                          : 'var(--md-on-surface-muted)',
                      }}
                      aria-hidden="true"
                    >
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex"
                      >
                        <Plus className="h-4 w-4" />
                      </motion.span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p
                          className="pb-6 pr-10 text-sm leading-relaxed sm:text-[15px]"
                          style={{ color: 'var(--md-on-surface-muted)' }}
                        >
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
