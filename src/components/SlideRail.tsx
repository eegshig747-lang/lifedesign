import { SLIDES } from '../data/presentationData';

interface SlideRailProps {
  activeSlideId: string;
  onJumpToSlide: (id: string) => void;
}

export function SlideRail({ activeSlideId, onJumpToSlide }: SlideRailProps) {
  return (
    <aside
      aria-label="Слайдын явц"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-1.5"
    >
      {SLIDES.map((slide) => {
        const isActive = slide.id === activeSlideId;
        return (
          <button
            key={slide.id}
            type="button"
            onClick={() => onJumpToSlide(slide.id)}
            title={`${slide.number}. ${slide.title}`}
            className="group flex items-center gap-2.5 py-1 cursor-pointer focus-visible:outline-none"
          >
            <span
              className={`text-[10px] font-mono-tabular transition-opacity duration-150 ${
                isActive ? 'opacity-100 text-[#F7F5EF]' : 'opacity-0 group-hover:opacity-80 text-white/60'
              }`}
            >
              {slide.number}
            </span>
            <span
              className={`block h-[2px] transition-all duration-200 ${
                isActive ? 'w-6 bg-[#D6523A]' : 'w-2.5 bg-white/25 group-hover:w-4 group-hover:bg-white/60'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
