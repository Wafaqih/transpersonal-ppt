import React from 'react';
import type { SlideMeta } from '../data/presentationData';
import type { ViewMode } from './Navigation';

interface SlideProps {
  meta: SlideMeta;
  mode: ViewMode;
  isFullscreen?: boolean;
  children: React.ReactNode;
}

export function Slide({ meta, mode, isFullscreen = false, children }: SlideProps) {
  const isCover = meta.id === 1;

  if (mode === 'presentation') {
    return (
      <section
        aria-label={`Slide ${meta.id}: ${meta.title}`}
        className={`mx-auto bg-white border border-[#142B45]/14 rounded-2xl shadow-[0_10px_35px_-18px_rgba(20,43,69,0.16)] flex flex-col justify-between p-5 sm:p-6 md:p-7 lg:p-8 md:aspect-video md:overflow-hidden ${
          isFullscreen
            ? 'w-full md:w-[min(100%,1280px,calc((100dvh-76px)*16/9))]'
            : 'w-full md:w-[min(100%,1160px,calc((100dvh-124px)*16/9))]'
        }`}
      >
        {/* Top subtle header row (no speaker labels) */}
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#142B45]/10 shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#142B45]/70">
            <span className="font-semibold text-[#4D827E] tabular-nums">
              Slide {String(meta.id).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{meta.kicker}</span>
          </div>

          <span className="text-xs text-[#142B45]/55">Psikologi Transpersonal</span>
        </div>

        {/* Main Slide Header & Content */}
        <div className="flex-1 flex flex-col justify-between py-3 md:py-3.5 min-h-0">
          {!isCover && (
            <header className="mb-3 shrink-0">
              <h1 className="font-display text-xl sm:text-2xl lg:text-[28px] font-medium text-[#142B45] leading-tight tracking-tight">
                {meta.title}
              </h1>
              <p className="text-xs sm:text-sm text-[#142B45]/75 mt-1 max-w-3xl leading-snug">
                {meta.subtitle}
              </p>
            </header>
          )}

          <div className="flex-1 flex flex-col justify-center min-h-0">{children}</div>
        </div>

        {/* Footer citation & slide count */}
        <footer className="pt-2.5 border-t border-[#142B45]/10 flex items-center justify-between gap-2 text-[11px] text-[#142B45]/60 shrink-0">
          <span>
            {meta.citation ? `Rujukan: ${meta.citation}` : 'Psikologi Transpersonal · Kelompok 5'}
          </span>
          <span className="tabular-nums">{meta.id} / 14</span>
        </footer>
      </section>
    );
  }

  // Reading mode (vertical scrollable editorial sections for mobile and study view)
  return (
    <article
      id={`slide-${meta.id}`}
      aria-label={`Slide ${meta.id}: ${meta.title}`}
      className="w-full max-w-[1040px] mx-auto bg-white border border-[#142B45]/14 rounded-2xl p-5 sm:p-7 md:p-9"
    >
      <div className="flex items-center justify-between gap-2 text-xs text-[#142B45]/65 mb-2">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#4D827E] tabular-nums">
            {String(meta.id).padStart(2, '0')} / 14
          </span>
          <span aria-hidden="true">·</span>
          <span>{meta.kicker}</span>
        </div>
        <span>Kelompok 5</span>
      </div>

      {!isCover && (
        <header className="mb-5">
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#142B45] leading-tight tracking-tight">
            {meta.title}
          </h2>
          <p className="text-sm sm:text-base text-[#142B45]/75 mt-1.5 max-w-3xl leading-relaxed">
            {meta.subtitle}
          </p>
        </header>
      )}

      <div>{children}</div>

      <footer className="mt-6 pt-4 border-t border-[#142B45]/10 flex items-center justify-between gap-3">
        <span className="text-xs text-[#142B45]/60">
          {meta.citation ? `Rujukan: ${meta.citation}` : 'Psikologi Transpersonal · Kelompok 5'}
        </span>
      </footer>
    </article>
  );
}
