import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SLIDES } from './data/presentationData';
import { PresentationStateProvider } from './context/PresentationStateContext';
import {
  PresentationControls,
  SlideIndexDrawer,
  TopBar,
  type ViewMode,
} from './components/Navigation';
import { Slide } from './components/Slide';
import { SlideContent } from './components/SlideContent';

function PresentationApp() {
  const prefersReducedMotion = useReducedMotion();

  // Prioritize Mode Baca automatically on mobile viewports (< 768px)
  const [mode, setMode] = useState<ViewMode>(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      return 'reading';
    }
    return 'presentation';
  });

  const [currentSlide, setCurrentSlide] = useState<number>(1);
  const [isIndexOpen, setIsIndexOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const totalSlides = SLIDES.length;
  const activeSlideMeta = SLIDES[currentSlide - 1] || SLIDES[0];

  const goToSlide = useCallback(
    (slideId: number) => {
      const clamped = Math.max(1, Math.min(totalSlides, slideId));
      setCurrentSlide(clamped);

      if (mode === 'reading') {
        requestAnimationFrame(() => {
          const el = document.getElementById(`slide-${clamped}`);
          if (el) {
            el.scrollIntoView({
              behavior: prefersReducedMotion ? 'auto' : 'smooth',
              block: 'start',
            });
          }
        });
      }
    },
    [mode, prefersReducedMotion, totalSlides]
  );

  const handleReset = useCallback(() => {
    setCurrentSlide(1);
    setIsIndexOpen(false);
    if (mode === 'reading') {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [mode, prefersReducedMotion]);

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(totalSlides, prev + 1));
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(1, prev - 1));
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen API is blocked by browser/iframe policy
    }
  }, []);

  // Sync fullscreen state with browser fullscreen events
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Keyboard navigation for Presentation Mode + 'f' fullscreen + Escape drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isIndexOpen) {
        setIsIndexOpen(false);
        return;
      }

      const target = e.target as HTMLElement | null;
      const tagName = target?.tagName?.toUpperCase();
      const isTyping =
        tagName === 'INPUT' ||
        tagName === 'TEXTAREA' ||
        tagName === 'SELECT' ||
        Boolean(target?.isContentEditable);

      if (isTyping) return;

      if ((e.key === 'f' || e.key === 'F') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      if (mode !== 'presentation' || isIndexOpen) return;

      const isInteractiveControl = tagName === 'BUTTON' || tagName === 'A';

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === ' ' && !isInteractiveControl) {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'Home') {
        e.preventDefault();
        handleReset();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, handleReset, isIndexOpen, mode, toggleFullscreen]);

  // Track visible slide while scrolling in Reading Mode
  useEffect(() => {
    if (mode !== 'reading') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const idAttr = visible[0].target.getAttribute('id');
          if (idAttr && idAttr.startsWith('slide-')) {
            const parsed = Number(idAttr.replace('slide-', ''));
            if (!Number.isNaN(parsed)) {
              setCurrentSlide(parsed);
            }
          }
        }
      },
      { threshold: [0.35, 0.6], rootMargin: '-80px 0px -30% 0px' }
    );

    SLIDES.forEach((s) => {
      const el = document.getElementById(`slide-${s.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [mode]);

  const isStaticDesktop = mode === 'presentation';

  return (
    <div
      className={`flex flex-col bg-[#F5F2EA] text-[#142B45] ${
        isStaticDesktop ? 'min-h-screen md:h-dvh md:overflow-hidden' : 'min-h-screen'
      }`}
    >
      {!(isFullscreen && mode === 'presentation') && (
        <TopBar
          mode={mode}
          onModeChange={(nextMode) => {
            setMode(nextMode);
            if (nextMode === 'reading') {
              requestAnimationFrame(() => {
                const el = document.getElementById(`slide-${currentSlide}`);
                el?.scrollIntoView({ behavior: 'auto', block: 'start' });
              });
            }
          }}
          onReset={handleReset}
          onToggleIndex={() => setIsIndexOpen((prev) => !prev)}
          currentSlide={currentSlide}
          isIndexOpen={isIndexOpen}
        />
      )}

      <main
        className={`flex-1 px-4 md:px-6 flex flex-col justify-center ${
          isStaticDesktop ? 'py-3 md:py-4 md:min-h-0' : 'py-5 md:py-6'
        }`}
      >
        {mode === 'presentation' ? (
          <div className="w-full flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlideMeta.id}
                className="w-full"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <Slide meta={activeSlideMeta} mode="presentation" isFullscreen={isFullscreen}>
                  <SlideContent
                    slideId={activeSlideMeta.id}
                    onNextSlide={activeSlideMeta.id === 1 ? handleNext : undefined}
                  />
                </Slide>
              </motion.div>
            </AnimatePresence>

            <PresentationControls
              currentSlide={currentSlide}
              totalSlides={totalSlides}
              onPrev={handlePrev}
              onNext={handleNext}
              isFullscreen={isFullscreen}
              onToggleFullscreen={toggleFullscreen}
            />
          </div>
        ) : (
          <div className="w-full space-y-6 pb-10">
            {SLIDES.map((slideMeta) => (
              <Slide key={slideMeta.id} meta={slideMeta} mode="reading">
                <SlideContent
                  slideId={slideMeta.id}
                  onNextSlide={slideMeta.id === 1 ? () => goToSlide(2) : undefined}
                />
              </Slide>
            ))}

            <div className="max-w-[1040px] mx-auto pt-2 flex items-center justify-between gap-4 text-xs text-[#142B45]/70">
              <span>Akhir Presentasi · 14 Slide · Kelompok 5</span>
              <button
                type="button"
                onClick={handleReset}
                className="px-3.5 py-2 rounded-lg bg-white border border-[#142B45]/15 text-[#142B45] font-medium hover:border-[#4D827E] cursor-pointer min-h-[40px]"
              >
                Kembali ke Slide 1
              </button>
            </div>
          </div>
        )}
      </main>

      <SlideIndexDrawer
        isOpen={isIndexOpen}
        onClose={() => setIsIndexOpen(false)}
        currentSlide={currentSlide}
        onSelectSlide={goToSlide}
      />
    </div>
  );
}

export default function App() {
  return (
    <PresentationStateProvider>
      <PresentationApp />
    </PresentationStateProvider>
  );
}
