import React from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  MonitorPlay,
  RotateCcw,
  X,
} from 'lucide-react';
import { SLIDES } from '../data/presentationData';

export type ViewMode = 'presentation' | 'reading';

interface TopBarProps {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  onReset: () => void;
  onToggleIndex: () => void;
  currentSlide: number;
  isIndexOpen: boolean;
}

export function TopBar({
  mode,
  onModeChange,
  onReset,
  onToggleIndex,
  currentSlide,
  isIndexOpen,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#F5F2EA]/95 backdrop-blur-sm border-b border-[#142B45]/12 shrink-0">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 h-12 flex items-center justify-between gap-3 md:gap-8">
        {/* Zone 1: Single-line brand title */}
        <button
          type="button"
          onClick={onReset}
          className="font-display text-base md:text-lg font-medium text-[#142B45] tracking-tight whitespace-nowrap shrink-0 hover:text-[#4D827E] transition-colors cursor-pointer truncate max-w-[140px] sm:max-w-none"
          title="Kembali ke Slide 1"
        >
          Psikologi Transpersonal
        </button>

        {/* Zone 2: Mode switcher & slide index */}
        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          <div
            role="group"
            aria-label="Pilih mode tampilan"
            className="inline-flex items-center p-0.5 rounded-lg bg-[#EDE8DC] border border-[#142B45]/10"
          >
            <button
              type="button"
              onClick={() => onModeChange('presentation')}
              aria-pressed={mode === 'presentation'}
              className={`inline-flex items-center gap-1.5 px-2.5 md:px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[32px] ${
                mode === 'presentation'
                  ? 'bg-[#142B45] text-[#F5F2EA]'
                  : 'text-[#142B45]/75 hover:text-[#142B45]'
              }`}
            >
              <MonitorPlay className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Mode Presentasi</span>
              <span className="sm:hidden">Slide</span>
            </button>
            <button
              type="button"
              onClick={() => onModeChange('reading')}
              aria-pressed={mode === 'reading'}
              className={`inline-flex items-center gap-1.5 px-2.5 md:px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[32px] ${
                mode === 'reading'
                  ? 'bg-[#142B45] text-[#F5F2EA]'
                  : 'text-[#142B45]/75 hover:text-[#142B45]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Mode Baca</span>
              <span className="sm:hidden">Baca</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleIndex}
            aria-expanded={isIndexOpen}
            className="inline-flex items-center gap-1.5 px-2.5 md:px-3 py-1 rounded-lg text-xs font-medium text-[#142B45] hover:bg-[#EDE8DC] border border-transparent hover:border-[#142B45]/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[34px]"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-[#4D827E]" aria-hidden="true" />
            <span className="hidden md:inline">Daftar Slide</span>
            <span className="tabular-nums text-[#142B45]/70">
              {String(currentSlide).padStart(2, '0')}/14
            </span>
          </button>
        </div>

        {/* Zone 3: Primary reset action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-white border border-[#142B45]/16 text-[#142B45] hover:border-[#4D827E] hover:text-[#365F5C] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[34px]"
            title="Reset ke slide pertama"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Reset Slide 1</span>
          </button>
        </div>
      </div>
    </header>
  );
}

interface PresentationControlsProps {
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function PresentationControls({
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
  isFullscreen,
  onToggleFullscreen,
}: PresentationControlsProps) {
  const progress = Math.round((currentSlide / totalSlides) * 100);

  return (
    <nav
      aria-label="Navigasi slide presentasi"
      className={`mx-auto mt-2.5 flex items-center justify-between gap-3 px-1 shrink-0 ${
        isFullscreen
          ? 'w-full md:w-[min(100%,1280px,calc((100dvh-76px)*16/9))]'
          : 'w-full md:w-[min(100%,1160px,calc((100dvh-124px)*16/9))]'
      }`}
    >
      {/* Compact left/right arrow controls */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentSlide <= 1}
          aria-label="Slide sebelumnya"
          title="Sebelumnya (Panah Kiri)"
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-[#142B45]/16 text-[#142B45] hover:border-[#4D827E] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={currentSlide >= totalSlides}
          aria-label="Slide berikutnya"
          title="Berikutnya (Panah Kanan / Spasi)"
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#142B45] text-[#F5F2EA] hover:bg-[#26405E] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Slim progress indicator */}
      <div className="flex items-center gap-3 flex-1 min-w-[120px] max-w-[340px]">
        <div
          className="w-full h-1.5 rounded-full bg-[#142B45]/12 overflow-hidden"
          role="progressbar"
          aria-valuenow={currentSlide}
          aria-valuemin={1}
          aria-valuemax={totalSlides}
          aria-label={`Progres slide ${currentSlide} dari ${totalSlides}`}
        >
          <div
            className="h-full bg-[#4D827E] transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs font-medium text-[#142B45] tabular-nums whitespace-nowrap shrink-0">
          {String(currentSlide).padStart(2, '0')} / {totalSlides}
        </span>
      </div>

      {/* Keyboard hint & compact Fullscreen button (F) */}
      <div className="flex items-center gap-2.5">
        <span className="hidden lg:inline text-[11px] text-[#142B45]/55 whitespace-nowrap">
          ← → · Spasi · F layar penuh
        </span>
        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-pressed={isFullscreen}
          aria-label={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
          title={isFullscreen ? 'Keluar layar penuh (F)' : 'Layar penuh (F)'}
          className={`inline-flex items-center gap-1.5 px-2.5 h-9 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            isFullscreen
              ? 'bg-[#142B45] text-[#F5F2EA] border-[#142B45]'
              : 'bg-white text-[#142B45] border-[#142B45]/16 hover:border-[#4D827E]'
          }`}
        >
          {isFullscreen ? (
            <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">{isFullscreen ? 'Keluar (F)' : 'Layar Penuh (F)'}</span>
        </button>
      </div>
    </nav>
  );
}

interface SlideIndexDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentSlide: number;
  onSelectSlide: (slideId: number) => void;
}

export function SlideIndexDrawer({
  isOpen,
  onClose,
  currentSlide,
  onSelectSlide,
}: SlideIndexDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#142B45]/40 backdrop-blur-[2px] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Daftar 14 Slide"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#F5F2EA] h-full overflow-y-auto border-l border-[#142B45]/15 p-5 md:p-6 flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#142B45]/12">
            <div>
              <p className="text-xs font-semibold text-[#4D827E]">Kelompok 5 · 14 Slide</p>
              <h2 className="font-display text-xl font-medium text-[#142B45]">Daftar Slide</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-[#142B45]/70 hover:text-[#142B45] hover:bg-[#EDE8DC] cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label="Tutup daftar slide"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-4 space-y-1.5">
            {SLIDES.map((slide) => {
              const active = slide.id === currentSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => {
                    onSelectSlide(slide.id);
                    onClose();
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-start gap-3 cursor-pointer min-h-[44px] ${
                    active
                      ? 'bg-[#142B45] text-[#F5F2EA] border-[#142B45]'
                      : 'bg-white text-[#142B45] border-[#142B45]/12 hover:border-[#4D827E]'
                  }`}
                >
                  <span
                    className={`text-xs font-semibold tabular-nums mt-0.5 shrink-0 ${
                      active ? 'text-[#C6A66B]' : 'text-[#4D827E]'
                    }`}
                  >
                    {String(slide.id).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <span className="leading-snug block">{slide.title}</span>
                    <span
                      className={`text-[11px] block mt-0.5 ${
                        active ? 'text-[#F5F2EA]/70' : 'text-[#142B45]/55'
                      }`}
                    >
                      {slide.kicker}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
