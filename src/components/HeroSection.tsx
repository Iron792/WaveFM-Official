import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Globe,
  Heart,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import { HERO_STATIONS, LINKS } from '../data/wavefm';
import { AndroidIcon } from './Icons';

interface HeroSectionProps {
  versionTag: string;
  downloadUrl: string;
}

const DIAL_TICKS = Array.from({ length: 41 }, (_, i) => {
  const freq = 88.0 + i * 0.5;
  const isMajor = i % 4 === 0;
  return { freq, isMajor, index: i };
});

export function HeroSection({ versionTag, downloadUrl }: HeroSectionProps) {
  const [stationIndex, setStationIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({
    'big-927': true,
    'vividh-1035': true,
  });

  const station = HERO_STATIONS[stationIndex];
  const isFavorited = !!favorites[station.id];

  const handlePrev = () => {
    setStationIndex((prev) => (prev - 1 + HERO_STATIONS.length) % HERO_STATIONS.length);
  };

  const handleNext = () => {
    setStationIndex((prev) => (prev + 1) % HERO_STATIONS.length);
  };

  const toggleFavorite = () => {
    setFavorites((prev) => ({
      ...prev,
      [station.id]: !prev[station.id],
    }));
  };

  // Map 88.0 - 108.0 MHz to 0% - 100% position along dial
  const dialPercent = Math.min(
    100,
    Math.max(0, ((station.frequency - 88.0) / (108.0 - 88.0)) * 100)
  );

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Copy & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p
            className="font-mono-tech mb-6 text-xs font-medium tracking-[0.12em]"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            ANDROID 7+ · OPEN SOURCE · 100% AD-FREE
          </p>

          <h1
            className="heading-tight text-[clamp(2.85rem,6vw,4.85rem)] font-extrabold leading-[1.03]"
            style={{ color: 'var(--md-on-surface)' }}
          >
            Radio,
            <br />
            <span className="font-editorial font-normal">without the static</span>
            <span style={{ color: 'var(--md-primary)' }}>.</span>
          </h1>

          <p
            className="mt-7 max-w-xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--md-on-surface-muted)' }}
          >
            Online Indian radio across all states, offline 3.5mm FM hardware support,
            and Material 3 craft—in an ultra-lightweight open-source APK.
          </p>

          <div className="mt-9 flex flex-col items-start gap-3">
            <div className="flex flex-nowrap items-center gap-2.5 sm:gap-3.5">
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
                View on GitHub
                <ArrowUpRight className="h-4 w-4 opacity-75" />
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

          <div
            className="font-mono-tech mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            <span>Kotlin &amp; Jetpack Compose</span>
            <span aria-hidden="true">·</span>
            <span>Media3 HLS</span>
            <span aria-hidden="true">·</span>
            <span>Pure AMOLED Black</span>
          </div>
        </motion.div>

        {/* Right: Interactive WaveFM Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex justify-center lg:col-span-5 lg:justify-end"
        >
          {/* Soft Radial Ambient Glow Behind Card */}
          <div
            className="pointer-events-none absolute -inset-6 rounded-[48px] opacity-60 blur-3xl transition-colors duration-500"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(var(--md-primary-rgb), 0.28), transparent 68%)',
            }}
            aria-hidden="true"
          />

          <div
            className="relative w-full max-w-[390px] overflow-hidden rounded-[34px] border p-5 shadow-2xl transition-colors sm:p-6"
            style={{
              backgroundColor: 'var(--md-surface-elevated)',
              borderColor: 'var(--md-outline-strong)',
            }}
          >
            {/* Subtle Ambient Top Wash inside Card */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-44 transition-colors duration-500"
              style={{
                background:
                  'linear-gradient(180deg, rgba(var(--md-primary-rgb), 0.14) 0%, transparent 100%)',
              }}
              aria-hidden="true"
            />

            {/* Top Bar: Version · Speaker · Codec */}
            <div className="relative flex items-center justify-between gap-2 pb-5">
              <span
                className="font-mono-tech text-xs font-medium"
                style={{ color: 'var(--md-on-surface-subtle)' }}
              >
                {versionTag}
              </span>

              <div
                className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium"
                style={{
                  borderColor: 'var(--md-outline)',
                  backgroundColor: 'var(--md-surface-container)',
                  color: 'var(--md-on-surface-muted)',
                }}
              >
                <Volume2 className="h-3 w-3" style={{ color: 'var(--md-primary)' }} />
                <span>Speaker</span>
              </div>

              <span
                className="font-mono-tech text-[11px] font-medium"
                style={{ color: 'var(--md-on-surface-subtle)' }}
              >
                {station.codec}
              </span>
            </div>

            {/* Interactive Hero Tuner Surface */}
            <div
              className="relative overflow-hidden rounded-[24px] border p-5"
              style={{
                backgroundColor: 'var(--md-surface-container)',
                borderColor: 'var(--md-outline)',
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider"
                    style={{
                      color: isPlaying ? 'var(--md-primary)' : 'var(--md-on-surface-subtle)',
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor: isPlaying
                          ? 'var(--md-primary)'
                          : 'var(--md-on-surface-subtle)',
                      }}
                    />
                    {isPlaying ? 'LIVE' : 'PAUSED'}
                  </span>
                  <span
                    className="font-mono-tech text-[11px]"
                    style={{ color: 'var(--md-on-surface-subtle)' }}
                  >
                    · {station.mode}
                  </span>
                </div>

                {/* Live Animated Waveform Bars */}
                <div
                  className="flex h-4 items-end gap-[3px]"
                  aria-label={isPlaying ? 'Audio waveform active' : 'Audio waveform paused'}
                >
                  {[0, 1, 2, 3, 4].map((bar) => (
                    <span
                      key={bar}
                      className={`w-[3px] rounded-full transition-all duration-200 ${
                        isPlaying ? 'animate-wave-bar' : ''
                      }`}
                      style={{
                        height: isPlaying ? '16px' : '4px',
                        backgroundColor: isPlaying
                          ? 'var(--md-primary)'
                          : 'var(--md-on-surface-subtle)',
                        animationDelay: `${bar * 120}ms`,
                        opacity: isPlaying ? 0.95 : 0.45,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Monospace Frequency Display */}
              <div className="mt-5 text-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={station.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="font-mono-tech flex items-baseline justify-center gap-1.5">
                      <span
                        className="text-5xl font-semibold tracking-tight sm:text-[3.35rem]"
                        style={{ color: 'var(--md-on-surface)' }}
                      >
                        {station.frequency.toFixed(1)}
                      </span>
                      <span
                        className="text-sm font-medium"
                        style={{ color: 'var(--md-on-surface-subtle)' }}
                      >
                        MHz
                      </span>
                    </div>

                    <p
                      className="mt-2.5 text-base font-bold tracking-tight"
                      style={{ color: 'var(--md-on-surface)' }}
                    >
                      {station.name}
                    </p>
                    <p
                      className="mt-0.5 truncate text-xs"
                      style={{ color: 'var(--md-on-surface-muted)' }}
                    >
                      {station.city} · {station.nowPlaying}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Animated Tick-Mark Frequency Dial */}
              <div className="mt-6">
                <div className="relative h-10 select-none">
                  {/* Ticks */}
                  <div className="flex h-full items-end justify-between px-1">
                    {DIAL_TICKS.map((tick) => {
                      const distance = Math.abs(tick.freq - station.frequency);
                      const isNear = distance < 1.2;
                      return (
                        <div
                          key={tick.index}
                          className="w-[1.5px] rounded-full transition-all duration-300"
                          style={{
                            height: tick.isMajor ? '22px' : isNear ? '15px' : '10px',
                            backgroundColor: isNear
                              ? 'var(--md-primary)'
                              : 'var(--md-outline-strong)',
                            opacity: isNear ? 1 : tick.isMajor ? 0.75 : 0.45,
                          }}
                        />
                      );
                    })}
                  </div>

                  {/* Animated Active Needle */}
                  <motion.div
                    className="pointer-events-none absolute bottom-0 top-0 w-[2.5px] -translate-x-1/2 rounded-full"
                    animate={{ left: `${dialPercent}%` }}
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    style={{
                      backgroundColor: 'var(--md-primary)',
                      boxShadow: '0 0 12px rgba(var(--md-primary-rgb), 0.75)',
                    }}
                  />
                </div>

                {/* Frequency Scale Labels */}
                <div
                  className="font-mono-tech mt-2 flex justify-between text-[10px]"
                  style={{ color: 'var(--md-on-surface-subtle)' }}
                >
                  <span>88.0</span>
                  <span>94.0</span>
                  <span>100.0</span>
                  <span>108.0</span>
                </div>
              </div>
            </div>

            {/* Station Preset Dots */}
            <div className="mt-4 flex items-center justify-center gap-1.5">
              {HERO_STATIONS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStationIndex(idx)}
                  aria-label={`Tune to ${s.name}`}
                  className="h-1.5 rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
                  style={{
                    width: idx === stationIndex ? '20px' : '6px',
                    backgroundColor:
                      idx === stationIndex
                        ? 'var(--md-primary)'
                        : 'var(--md-outline-strong)',
                  }}
                />
              ))}
            </div>

            {/* Transport Controls: Prev · Play/Pause · Next · Favorite */}
            <div className="mt-5 flex items-center justify-between px-2">
              <button
                type="button"
                onClick={toggleFavorite}
                aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
                aria-pressed={isFavorited}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:bg-[var(--md-surface-container)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
                style={{
                  borderColor: isFavorited
                    ? 'var(--md-primary-border)'
                    : 'var(--md-outline)',
                  backgroundColor: isFavorited
                    ? 'var(--md-primary-container)'
                    : 'transparent',
                  color: isFavorited ? 'var(--md-primary)' : 'var(--md-on-surface-muted)',
                }}
              >
                <Heart
                  className="h-4 w-4"
                  fill={isFavorited ? 'currentColor' : 'none'}
                />
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous station"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:bg-[var(--md-surface-container)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
                  style={{
                    borderColor: 'var(--md-outline)',
                    color: 'var(--md-on-surface)',
                  }}
                >
                  <SkipBack className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause radio playback' : 'Play radio playback'}
                  className="inline-flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-surface-elevated)]"
                  style={{
                    backgroundColor: 'var(--md-primary)',
                    color: 'var(--md-on-primary)',
                  }}
                >
                  {isPlaying ? (
                    <Pause className="h-5 w-5" fill="currentColor" />
                  ) : (
                    <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next station"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:bg-[var(--md-surface-container)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
                  style={{
                    borderColor: 'var(--md-outline)',
                    color: 'var(--md-on-surface)',
                  }}
                >
                  <SkipForward className="h-4 w-4" />
                </button>
              </div>

              <span
                className="font-mono-tech w-11 text-right text-[11px]"
                style={{ color: 'var(--md-on-surface-subtle)' }}
              >
                {String(stationIndex + 1).padStart(2, '0')}/{String(HERO_STATIONS.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
