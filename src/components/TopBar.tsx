import { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { SLIDES } from '../data/presentationData';

interface TopBarProps {
  activeSlideId: string;
  onJumpToSlide: (id: string) => void;
}

export function TopBar({ activeSlideId, onJumpToSlide }: TopBarProps) {
  const [indexOpen, setIndexOpen] = useState(false);

  const currentSlide = SLIDES.find((s) => s.id === activeSlideId) ?? SLIDES[0];

  const handleSelect = (id: string) => {
    setIndexOpen(false);
    onJumpToSlide(id);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 bg-[#0a0b0c]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto h-14 px-4 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#slide-01"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('slide-01');
            }}
            className="font-display text-lg font-bold tracking-wider uppercase text-[#F7F5EF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6523A]"
          >
            ЗҮГ · LIFE DESIGN
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Танилцуулгын хэсгүүд"
            className="hidden md:flex items-center gap-7 text-xs font-medium tracking-wider text-white/70"
          >
            <a
              href="#slide-02"
              onClick={(e) => {
                e.preventDefault();
                handleSelect('slide-02');
              }}
              className="hover:text-[#F7F5EF] transition-colors whitespace-nowrap shrink-0"
            >
              ASUUDAL
            </a>
            <a
              href="#slide-04"
              onClick={(e) => {
                e.preventDefault();
                handleSelect('slide-04');
              }}
              className="hover:text-[#F7F5EF] transition-colors whitespace-nowrap shrink-0"
            >
              SUDALGAA
            </a>
            <a
              href="#slide-solution"
              onClick={(e) => {
                e.preventDefault();
                handleSelect('slide-solution');
              }}
              className="hover:text-[#F7F5EF] transition-colors whitespace-nowrap shrink-0"
            >
              SHIIDEL
            </a>
            <a
              href="#slide-09"
              onClick={(e) => {
                e.preventDefault();
                handleSelect('slide-09');
              }}
              className="hover:text-[#F7F5EF] transition-colors whitespace-nowrap shrink-0"
            >
              TURSHILT
            </a>
            <a
              href="#slide-conclusion"
              onClick={(e) => {
                e.preventDefault();
                handleSelect('slide-conclusion');
              }}
              className="hover:text-[#F7F5EF] transition-colors whitespace-nowrap shrink-0"
            >
              DUGNELT
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIndexOpen((prev) => !prev)}
              aria-expanded={indexOpen}
              aria-label="Слайдуудын жагсаалт"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-[#F7F5EF] bg-[#171A1E] border border-white/15 hover:border-[#D6523A]/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6523A]"
            >
              <span className="font-mono-tabular text-[#D6523A]">
                {currentSlide.number}/{SLIDES.length}
              </span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${indexOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Slide Index Drawer */}
      {indexOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end"
          onClick={() => setIndexOpen(false)}
        >
          <aside
            aria-label="Слайдын жагсаалт"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#121417] border-l border-white/10 h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">ЗҮГ · LIFE DESIGN</p>
                  <h2 className="font-display text-2xl font-bold uppercase text-[#F7F5EF] mt-1">
                    Танилцуулгын бүтэц
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIndexOpen(false)}
                  aria-label="Хаах"
                  className="p-2 text-white/60 hover:text-white border border-white/10 hover:border-white/25 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 space-y-2">
                {SLIDES.map((slide) => {
                  const isActive = slide.id === activeSlideId;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => handleSelect(slide.id)}
                      className={`w-full text-left px-3.5 py-3 border transition-colors cursor-pointer flex items-start gap-3 ${
                        isActive
                          ? 'bg-[#171A1E] border-[#D6523A]/70 text-[#F7F5EF]'
                          : 'bg-transparent border-white/10 text-white/75 hover:border-white/25 hover:text-[#F7F5EF]'
                      }`}
                    >
                      <span
                        className={`font-mono-tabular text-xs pt-0.5 shrink-0 ${
                          isActive ? 'text-[#D6523A]' : 'text-white/40'
                        }`}
                      >
                        {slide.number}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] text-white/45 truncate">{slide.part}</div>
                        <div className="text-sm font-medium mt-0.5">{slide.title}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 text-xs text-white/45 flex items-center justify-between">
              <span>Design Thinking MMS211</span>
              <span>↑ ↓ товчоор шилжих боломжтой</span>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
