import { useEffect, useState, useCallback } from 'react';
import { SLIDES } from './data/presentationData';
import { TopBar } from './components/TopBar';
import { SlideRail } from './components/SlideRail';
import { LifeMapHero } from './components/LifeMapHero';
import { ProblemAndMethodology } from './components/ProblemAndMethodology';
import { ResearchFindings } from './components/ResearchFindings';
import { ProblemDefinition } from './components/ProblemDefinition';
import { TestingAndResults } from './components/TestingAndResults';

export default function App() {
  const [activeSlideId, setActiveSlideId] = useState(SLIDES[0].id);

  const jumpToSlide = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SLIDES.forEach((slide) => {
      const el = document.getElementById(slide.id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSlideId(slide.id);
            }
          });
        },
        {
          rootMargin: '-35% 0px -45% 0px',
          threshold: 0,
        },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      if (e.key === 'PageDown') {
        e.preventDefault();
        const idx = SLIDES.findIndex((s) => s.id === activeSlideId);
        const next = SLIDES[Math.min(SLIDES.length - 1, idx + 1)];
        if (next) jumpToSlide(next.id);
      } else if (e.key === 'PageUp') {
        e.preventDefault();
        const idx = SLIDES.findIndex((s) => s.id === activeSlideId);
        const prev = SLIDES[Math.max(0, idx - 1)];
        if (prev) jumpToSlide(prev.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSlideId, jumpToSlide]);

  return (
    <div className="min-h-screen bg-[#0a0b0c] text-white selection:bg-[#D6523A] selection:text-white">
      <TopBar activeSlideId={activeSlideId} onJumpToSlide={jumpToSlide} />
      <SlideRail activeSlideId={activeSlideId} onJumpToSlide={jumpToSlide} />

      <main>
        <LifeMapHero onStartPresentation={() => jumpToSlide('slide-02')} />
        <ProblemAndMethodology />
        <ResearchFindings />
        <ProblemDefinition />
        <TestingAndResults onBackToTop={() => jumpToSlide('slide-01')} />
      </main>
    </div>
  );
}
