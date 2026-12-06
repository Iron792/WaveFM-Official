import React, { useCallback, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  Gauge,
  Headphones,
  MapPin,
  MoonStar,
  Palette,
  Radio,
  ShieldCheck,
  Sliders,
  Wifi,
} from 'lucide-react';
import { FEATURE_CARDS, type FeatureCardItem } from '../data/wavefm';

function FeatureCardVisual({ type }: { type: FeatureCardItem['visualType'] }) {
  switch (type) {
    case 'opensource':
      return (
        <div
          className="flex h-full flex-col justify-between rounded-2xl border p-4"
          style={{
            backgroundColor: 'var(--md-surface-container)',
            borderColor: 'var(--md-outline)',
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="font-mono-tech text-[11px]"
              style={{ color: 'var(--md-primary)' }}
            >
              github.com/iron792/WaveFM
            </span>
            <Code2 className="h-4 w-4" style={{ color: 'var(--md-on-surface-subtle)' }} />
          </div>
          <div className="my-3 grid grid-cols-3 gap-2 text-center">
            {[
              { label: 'Ad SDKs', val: '0' },
              { label: 'Trackers', val: '0' },
              { label: 'Paywalls', val: '0' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border px-2 py-2.5"
                style={{
                  backgroundColor: 'var(--md-surface-elevated)',
                  borderColor: 'var(--md-outline)',
                }}
              >
                <div
                  className="font-mono-tech text-lg font-semibold"
                  style={{ color: 'var(--md-on-surface)' }}
                >
                  {item.val}
                </div>
                <div
                  className="text-[11px]"
                  style={{ color: 'var(--md-on-surface-subtle)' }}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>
          <div
            className="flex items-center gap-2 text-xs"
            style={{ color: 'var(--md-on-surface-muted)' }}
          >
            <ShieldCheck className="h-3.5 w-3.5" style={{ color: 'var(--md-primary)' }} />
            <span>Auditable Kotlin &amp; Compose source</span>
          </div>
        </div>
      );

    case 'dualfm':
      return (
        <div
          className="flex h-full flex-col justify-between rounded-2xl border p-4"
          style={{
            backgroundColor: 'var(--md-surface-container)',
            borderColor: 'var(--md-outline)',
          }}
        >
          <div className="grid grid-cols-2 gap-2.5">
            <div
              className="rounded-xl border p-3"
              style={{
                backgroundColor: 'var(--md-primary-container)',
                borderColor: 'var(--md-primary-border)',
              }}
            >
              <Wifi className="h-4 w-4" style={{ color: 'var(--md-primary)' }} />
              <p
                className="mt-2 text-xs font-semibold"
                style={{ color: 'var(--md-on-surface)' }}
              >
                Online Radio
              </p>
              <p
                className="font-mono-tech mt-0.5 text-[10px]"
                style={{ color: 'var(--md-on-surface-muted)' }}
              >
                AAC · HLS · Wi-Fi/5G
              </p>
            </div>
            <div
              className="rounded-xl border p-3"
              style={{
                backgroundColor: 'var(--md-surface-elevated)',
                borderColor: 'var(--md-outline)',
              }}
            >
              <Headphones className="h-4 w-4" style={{ color: 'var(--md-on-surface)' }} />
              <p
                className="mt-2 text-xs font-semibold"
                style={{ color: 'var(--md-on-surface)' }}
              >
                Offline 3.5mm
              </p>
              <p
                className="font-mono-tech mt-0.5 text-[10px]"
                style={{ color: 'var(--md-on-surface-muted)' }}
              >
                Wired antenna · 0 data
              </p>
            </div>
          </div>
          <p
            className="font-mono-tech mt-3 text-[11px]"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            Seamless switch between web streams &amp; FM chip
          </p>
        </div>
      );

    case 'directory':
      return (
        <div
          className="flex h-full flex-col justify-between rounded-2xl border p-4"
          style={{
            backgroundColor: 'var(--md-surface-container)',
            borderColor: 'var(--md-outline)',
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-xs font-semibold"
              style={{ color: 'var(--md-on-surface)' }}
            >
              Regional Coverage
            </span>
            <MapPin className="h-4 w-4" style={{ color: 'var(--md-primary)' }} />
          </div>
          <div className="my-2.5 flex flex-wrap gap-1.5">
            {[
              'Maharashtra',
              'Madhya Pradesh',
              'Tamil Nadu',
              'Kerala',
              'Delhi',
              'West Bengal',
              'Punjab',
              '+29 more',
            ].map((st, idx) => (
              <span
                key={st}
                className="font-mono-tech rounded-md border px-2 py-1 text-[10px]"
                style={{
                  borderColor: idx === 0 ? 'var(--md-primary-border)' : 'var(--md-outline)',
                  backgroundColor:
                    idx === 0 ? 'var(--md-primary-container)' : 'var(--md-surface-elevated)',
                  color: idx === 0 ? 'var(--md-primary)' : 'var(--md-on-surface-muted)',
                }}
              >
                {st}
              </span>
            ))}
          </div>
          <span
            className="font-mono-tech text-[11px]"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            Curated India + Radio Browser live index
          </span>
        </div>
      );

    case 'dial':
      return (
        <div
          className="flex h-full flex-col justify-between rounded-2xl border p-4"
          style={{
            backgroundColor: 'var(--md-surface-container)',
            borderColor: 'var(--md-outline)',
          }}
        >
          <div className="flex items-baseline justify-between">
            <span
              className="font-mono-tech text-2xl font-semibold"
              style={{ color: 'var(--md-on-surface)' }}
            >
              98.3 <span className="text-xs font-normal opacity-60">MHz</span>
            </span>
            <Sliders className="h-4 w-4" style={{ color: 'var(--md-primary)' }} />
          </div>
          <div className="my-3 flex h-10 items-end justify-between gap-[3px]">
            {Array.from({ length: 27 }).map((_, i) => {
              const active = i === 14;
              const major = i % 5 === 0;
              return (
                <span
                  key={i}
                  className="w-[2px] rounded-full"
                  style={{
                    height: active ? '36px' : major ? '22px' : '11px',
                    backgroundColor: active
                      ? 'var(--md-primary)'
                      : 'var(--md-outline-strong)',
                  }}
                />
              );
            })}
          </div>
          <div
            className="font-mono-tech flex justify-between text-[10px]"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            <span>87.5</span>
            <span>98.3 LOCKED</span>
            <span>108.0</span>
          </div>
        </div>
      );

    case 'material3':
      return (
        <div
          className="flex h-full flex-col justify-between rounded-2xl border p-4"
          style={{
            backgroundColor: 'var(--md-surface-container)',
            borderColor: 'var(--md-outline)',
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-xs font-semibold"
              style={{ color: 'var(--md-on-surface)' }}
            >
              Adaptive Surfaces
            </span>
            <Palette className="h-4 w-4" style={{ color: 'var(--md-primary)' }} />
          </div>
          <div className="my-3 grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-white/10 bg-[#000000] p-2.5 text-white">
              <span className="font-mono-tech block text-[10px] opacity-70">#000000</span>
              <span className="text-[11px] font-semibold">AMOLED</span>
            </div>
            <div className="rounded-xl border border-black/10 bg-[#F7F8FA] p-2.5 text-[#0D1017]">
              <span className="font-mono-tech block text-[10px] opacity-60">#F7F8FA</span>
              <span className="text-[11px] font-semibold">Light</span>
            </div>
            <div
              className="rounded-xl border p-2.5"
              style={{
                backgroundColor: 'var(--md-primary-container)',
                borderColor: 'var(--md-primary-border)',
                color: 'var(--md-on-surface)',
              }}
            >
              <span
                className="font-mono-tech block text-[10px]"
                style={{ color: 'var(--md-primary)' }}
              >
                Monet
              </span>
              <span className="text-[11px] font-semibold">Dynamic</span>
            </div>
          </div>
          <span
            className="font-mono-tech text-[11px]"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            True zero-nit pixels on OLED displays
          </span>
        </div>
      );

    case 'media3':
      return (
        <div
          className="flex h-full flex-col justify-between rounded-2xl border p-4"
          style={{
            backgroundColor: 'var(--md-surface-container)',
            borderColor: 'var(--md-outline)',
          }}
        >
          <div
            className="flex items-center gap-3 rounded-xl border p-3"
            style={{
              backgroundColor: 'var(--md-surface-elevated)',
              borderColor: 'var(--md-outline)',
            }}
          >
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
              style={{
                backgroundColor: 'var(--md-primary-container)',
                color: 'var(--md-primary)',
              }}
            >
              <Radio className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p
                className="truncate text-xs font-semibold"
                style={{ color: 'var(--md-on-surface)' }}
              >
                Vividh Bharati · 103.5
              </p>
              <p
                className="font-mono-tech truncate text-[10px]"
                style={{ color: 'var(--md-on-surface-muted)' }}
              >
                ICY: Chhaya Geet · HLS .m3u8
              </p>
            </div>
          </div>
          <div
            className="font-mono-tech mt-3 flex items-center justify-between text-[11px]"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            <span>MediaSession Service</span>
            <span style={{ color: 'var(--md-primary)' }}>Canvas Art</span>
          </div>
        </div>
      );

    case 'sleep':
      return (
        <div
          className="flex h-full flex-col justify-between rounded-2xl border p-4"
          style={{
            backgroundColor: 'var(--md-surface-container)',
            borderColor: 'var(--md-outline)',
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="font-mono-tech text-xs font-semibold"
              style={{ color: 'var(--md-on-surface)' }}
            >
              30:00 · Fade active
            </span>
            <MoonStar className="h-4 w-4" style={{ color: 'var(--md-primary)' }} />
          </div>
          <svg
            viewBox="0 0 220 52"
            className="my-2 h-12 w-full"
            aria-hidden="true"
          >
            <path
              d="M 4 12 L 130 12 C 165 12, 185 42, 216 44"
              fill="none"
              stroke="var(--md-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="130" cy="12" r="3.5" fill="var(--md-primary)" />
            <text
              x="138"
              y="26"
              fill="var(--md-on-surface-subtle)"
              fontSize="9"
              fontFamily="var(--font-mono)"
            >
              5s fade-out
            </text>
          </svg>
          <span
            className="font-mono-tech text-[11px]"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            Synced inline hardware volume control
          </span>
        </div>
      );

    case 'lightweight':
      return (
        <div
          className="flex h-full flex-col justify-between rounded-2xl border p-4"
          style={{
            backgroundColor: 'var(--md-surface-container)',
            borderColor: 'var(--md-outline)',
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-xs font-semibold"
              style={{ color: 'var(--md-on-surface)' }}
            >
              R8 Full-Mode Build
            </span>
            <Gauge className="h-4 w-4" style={{ color: 'var(--md-primary)' }} />
          </div>
          <div className="my-3 flex items-baseline gap-5">
            <div>
              <span
                className="font-mono-tech text-2xl font-semibold"
                style={{ color: 'var(--md-on-surface)' }}
              >
                ~4.6
              </span>
              <span
                className="font-mono-tech ml-1 text-xs"
                style={{ color: 'var(--md-on-surface-subtle)' }}
              >
                MB
              </span>
            </div>
            <div>
              <span
                className="font-mono-tech text-2xl font-semibold"
                style={{ color: 'var(--md-primary)' }}
              >
                120
              </span>
              <span
                className="font-mono-tech ml-1 text-xs"
                style={{ color: 'var(--md-on-surface-subtle)' }}
              >
                Hz
              </span>
            </div>
          </div>
          <span
            className="font-mono-tech text-[11px]"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            Zero-bloat HTTP · Instant cold start
          </span>
        </div>
      );
  }
}

interface DraggableTopCardProps {
  card: FeatureCardItem;
  onSwipeNext: () => void;
  onSwipePrev: () => void;
}

function DraggableTopCard({ card, onSwipeNext, onSwipePrev }: DraggableTopCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-10, 0, 10]);
  const opacity = useTransform(x, [-260, -140, 0, 140, 260], [0.55, 0.92, 1, 0.92, 0.55]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -75 || info.velocity.x < -380) {
      onSwipeNext();
    } else if (info.offset.x > 75 || info.velocity.x > 380) {
      onSwipePrev();
    }
  };

  return (
    <motion.article
      key={card.id}
      style={{ x, rotate, opacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.85}
      onDragEnd={handleDragEnd}
      initial={{ scale: 0.95, y: 18, opacity: 0 }}
      animate={{ scale: 1, x: 0, y: 0, rotate: 0, opacity: 1 }}
      exit={{ x: -240, opacity: 0, rotate: -10, transition: { duration: 0.22 } }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      whileTap={{ cursor: 'grabbing' }}
      className="absolute inset-0 z-30 flex cursor-grab flex-col justify-between rounded-[28px] border p-6 shadow-2xl select-none sm:p-7"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-[28px]"
        style={{
          backgroundColor: 'var(--md-surface-elevated)',
          border: '1px solid var(--md-outline-strong)',
        }}
      />

      <div>
        <div className="flex items-center justify-between gap-4">
          <span
            className="font-mono-tech text-xs font-semibold tracking-wider"
            style={{ color: 'var(--md-primary)' }}
          >
            {card.index}
          </span>
          <span
            className="font-mono-tech text-xs"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            {card.tag}
          </span>
        </div>

        <h3
          className="heading-tight mt-5 text-2xl font-bold leading-snug sm:text-[1.65rem]"
          style={{ color: 'var(--md-on-surface)' }}
        >
          {card.title}
        </h3>

        <p
          className="mt-3 text-sm leading-relaxed sm:text-[15px]"
          style={{ color: 'var(--md-on-surface-muted)' }}
        >
          {card.description}
        </p>
      </div>

      <div className="mt-5 h-[142px]">
        <FeatureCardVisual type={card.visualType} />
      </div>

      <div
        className="font-mono-tech mt-4 flex items-center justify-between border-t pt-3.5 text-[11px]"
        style={{
          borderColor: 'var(--md-outline)',
          color: 'var(--md-on-surface-subtle)',
        }}
      >
        <span>{card.detail}</span>
        <span>Drag or use ← →</span>
      </div>
    </motion.article>
  );
}

export function FeatureDeckSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = FEATURE_CARDS.length;

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  // Top 3 visible cards in the fanned 3D deck
  const card0 = FEATURE_CARDS[activeIndex];
  const card1 = FEATURE_CARDS[(activeIndex + 1) % total];
  const card2 = FEATURE_CARDS[(activeIndex + 2) % total];

  return (
    <section
      id="features"
      className="mx-auto max-w-6xl border-t px-5 py-20 sm:px-8 lg:py-28"
      style={{ borderColor: 'var(--md-outline)' }}
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p
            className="font-mono-tech mb-4 text-xs tracking-[0.12em]"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            SWIPE TO EXPLORE · 8 FEATURES
          </p>
          <h2
            className="heading-tight text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-[2.65rem]"
            style={{ color: 'var(--md-on-surface)' }}
          >
            Made for the{' '}
            <span className="font-editorial font-normal">way you tune in</span>
            <span style={{ color: 'var(--md-primary)' }}>.</span>
          </h2>
        </div>

        {/* Desktop Prev / Next Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous feature card"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:bg-[var(--md-surface-container)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
            style={{
              borderColor: 'var(--md-outline-strong)',
              color: 'var(--md-on-surface)',
            }}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next feature card"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:bg-[var(--md-surface-container)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
            style={{
              borderColor: 'var(--md-outline-strong)',
              color: 'var(--md-on-surface)',
            }}
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main 12-Col Split: Left Quick Index + Right 3D Fanned Card Deck */}
      <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left: Compact Interactive Feature Index (Desktop) */}
        <div className="order-2 space-y-1.5 lg:order-1 lg:col-span-5">
          {FEATURE_CARDS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
                style={{
                  backgroundColor: isActive
                    ? 'var(--md-surface-container)'
                    : 'transparent',
                }}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className="font-mono-tech shrink-0 text-xs font-medium"
                    style={{
                      color: isActive
                        ? 'var(--md-primary)'
                        : 'var(--md-on-surface-subtle)',
                    }}
                  >
                    {item.index.slice(0, 2)}
                  </span>
                  <span
                    className="truncate text-sm font-medium"
                    style={{
                      color: isActive
                        ? 'var(--md-on-surface)'
                        : 'var(--md-on-surface-muted)',
                    }}
                  >
                    {item.title}
                  </span>
                </div>
                {isActive && (
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: 'var(--md-primary)' }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Draggable / Swipeable 3D Stacked Card Deck */}
        <div className="order-1 flex flex-col items-center lg:order-2 lg:col-span-7">
          <div
            tabIndex={0}
            onKeyDown={handleKeyDown}
            role="region"
            aria-roledescription="carousel"
            aria-label="WaveFM feature cards. Use left and right arrow keys or drag cards to navigate."
            className="relative h-[430px] w-full max-w-[460px] rounded-[30px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)] sm:h-[420px]"
          >
            {/* Ambient subtle glow */}
            <div
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[40px] opacity-40 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at 55% 45%, rgba(var(--md-primary-rgb), 0.22), transparent 68%)',
              }}
              aria-hidden="true"
            />

            {/* Back Card (3rd in stack) */}
            <motion.div
              key={`back-${card2.id}`}
              animate={{
                scale: 0.9,
                x: 28,
                y: 22,
                rotate: 4.2,
                opacity: 0.42,
              }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              className="pointer-events-none absolute inset-0 z-10 rounded-[28px] border p-7"
              style={{
                backgroundColor: 'var(--md-surface-container)',
                borderColor: 'var(--md-outline)',
              }}
              aria-hidden="true"
            >
              <span
                className="font-mono-tech text-xs"
                style={{ color: 'var(--md-on-surface-subtle)' }}
              >
                {card2.index}
              </span>
              <p
                className="mt-4 text-xl font-bold opacity-60"
                style={{ color: 'var(--md-on-surface)' }}
              >
                {card2.title}
              </p>
            </motion.div>

            {/* Middle Card (2nd in stack) */}
            <motion.div
              key={`mid-${card1.id}`}
              animate={{
                scale: 0.95,
                x: 15,
                y: 11,
                rotate: 2.1,
                opacity: 0.72,
              }}
              transition={{ type: 'spring', stiffness: 290, damping: 28 }}
              onClick={handleNext}
              className="absolute inset-0 z-20 cursor-pointer rounded-[28px] border p-7"
              style={{
                backgroundColor: 'var(--md-surface-container-strong)',
                borderColor: 'var(--md-outline-strong)',
              }}
              aria-hidden="true"
            >
              <span
                className="font-mono-tech text-xs"
                style={{ color: 'var(--md-on-surface-subtle)' }}
              >
                {card1.index}
              </span>
              <p
                className="mt-4 text-xl font-bold opacity-75"
                style={{ color: 'var(--md-on-surface)' }}
              >
                {card1.title}
              </p>
            </motion.div>

            {/* Front Draggable Card */}
            <AnimatePresence mode="popLayout">
              <DraggableTopCard
                key={card0.id}
                card={card0}
                onSwipeNext={handleNext}
                onSwipePrev={handlePrev}
              />
            </AnimatePresence>
          </div>

          {/* Animated Pill Pagination Dots */}
          <div
            className="mt-10 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Feature slides"
          >
            {FEATURE_CARDS.map((card, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show feature ${idx + 1}: ${card.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className="h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
                  style={{
                    width: isCurrent ? '28px' : '8px',
                    backgroundColor: isCurrent
                      ? 'var(--md-primary)'
                      : 'var(--md-outline-strong)',
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
