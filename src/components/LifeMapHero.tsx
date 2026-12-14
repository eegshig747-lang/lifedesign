import { useState } from 'react';
import { ArrowDown, Compass, Pencil, Check } from 'lucide-react';

interface LifeMapHeroProps {
  onStartPresentation: () => void;
}

export function LifeMapHero({ onStartPresentation }: LifeMapHeroProps) {
  const [imgError, setImgError] = useState(false);
  const [editingStory, setEditingStory] = useState(false);
  const [leftTitle, setLeftTitle] = useState('ЗҮГ · Луужин (Life Design)');
  const [leftDescription, setLeftDescription] = useState(
    'Өөрийн зүгээ олж, амьдралын тэнцвэр ба үзэл санаандаа тулгуурлан зорилгоо жижиг алхам болгох систем.',
  );
  const [leftSource, setLeftSource] = useState('zuglife.pages.dev · Судалгаа ба 7 хоногийн туршилт');
  const [editingTeam, setEditingTeam] = useState(false);
  const [teamName, setTeamName] = useState('Баг: Life Map · MMS211');
  const [teamMembers, setTeamMembers] = useState('Гишүүдийн нэрсийг энд бичиж болно');
  const [compassStepIndex, setCompassStepIndex] = useState(0);

  const compassDirections = [
    { angle: 0, label: 'Х · ХААНА БАЙНА' },
    { angle: 90, label: 'З · ЛУУЖИН' },
    { angle: 180, label: 'Ө · ЗАМАА ОЛОХ' },
    { angle: 270, label: 'Б · ТУРШИЖ ҮЗЭХ' },
  ];

  const activeCompass = compassDirections[compassStepIndex];

  return (
    <section
      id="slide-01"
      className="relative min-h-screen w-full overflow-hidden bg-[#0a0b0c] pt-14 flex flex-col justify-between"
    >
      {/* Full-bleed background Life Map terrain visual */}
      <div className="absolute inset-0 pointer-events-none">
        {!imgError ? (
          <img
            src="/src/assets/images/hero_lifemap_aerial_1797272626192.jpg"
            alt="Харанхуй галт уулын чулуурхаг газрын дундуур татсан гэрэлтүүлэгтэй амьдралын замын тэнхлэг"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center opacity-85"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-b from-[#111317] via-[#0a0b0c] to-[#0a0b0c]" />
        )}

        {/* Calibrated multi-stop vertical scrim matching editorial dark hero contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10,11,12,0.72) 0%, rgba(10,11,12,0.42) 22%, rgba(10,11,12,0.22) 45%, rgba(10,11,12,0.58) 76%, rgba(10,11,12,0.96) 100%)',
          }}
        />
      </div>

      {/* Central vertical Life Map axis line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-14 bottom-0 w-px -translate-x-1/2 lifemap-axis-line"
      />

      {/* Stage content composed around central axis */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 sm:px-10 pt-10 sm:pt-14 pb-12 flex-1 flex flex-col justify-between">
        {/* Top Headline Zone */}
        <div className="text-center max-w-4xl mx-auto">
          <h1
            className="mt-2 font-display font-bold uppercase text-[#F7F5EF] tracking-tight leading-[0.94] drop-shadow-[0_16px_36px_rgba(0,0,0,0.65)]"
            style={{ fontSize: 'clamp(2.75rem, 6.2vw, 5.25rem)', textWrap: 'balance' }}
          >
            <span className="block anim-line-1">LIFE DESIGN</span>
            <span className="block anim-line-2">ИРЭЭДҮЙН ЗОРИЛГОО</span>
            <span className="block anim-line-3 text-[#F7F5EF]/95">БОДИТ ҮЙЛДЭЛ</span>
            <span className="block anim-line-4 text-[#D6523A]">БОЛГОХ НЬ</span>
          </h1>
        </div>

        {/* Central Accent Mark SVG + Mirrored Left/Right Axis Blocks */}
        <div className="mt-10 sm:mt-14">
          {/* Interactive Rotating Luujin (Compass) on the central axis */}
          <div className="flex flex-col items-center mb-8 sm:mb-10 anim-mark">
            <button
              type="button"
              onClick={() => setCompassStepIndex((prev) => (prev + 1) % compassDirections.length)}
              aria-label="Луужин эргүүлэх"
              title="Луужин эргүүлэх"
              className="group relative flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6523A]"
            >
              <svg
                className="w-28 h-28 sm:w-32 sm:h-32 overflow-visible"
                viewBox="0 0 120 120"
                fill="none"
              >
                {/* Outer rotating degree dial */}
                <g className="compass-ring-spin">
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    stroke="rgba(247,245,239,0.22)"
                    strokeWidth="1"
                    strokeDasharray="2 6"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="46"
                    stroke="#D6523A"
                    strokeWidth="1.4"
                    strokeDasharray="68 24 14 24"
                  />
                  <line x1="60" y1="6" x2="60" y2="12" stroke="#D6523A" strokeWidth="1.5" />
                  <line x1="114" y1="60" x2="108" y2="60" stroke="rgba(247,245,239,0.5)" strokeWidth="1.2" />
                  <line x1="60" y1="114" x2="60" y2="108" stroke="rgba(247,245,239,0.5)" strokeWidth="1.2" />
                  <line x1="6" y1="60" x2="12" y2="60" stroke="rgba(247,245,239,0.5)" strokeWidth="1.2" />
                </g>

                {/* Inner dark compass face */}
                <circle
                  cx="60"
                  cy="60"
                  r="40"
                  fill="#0A0B0C"
                  fillOpacity="0.88"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1"
                />

                {/* Cardinal Labels Х / З / Ө / Б */}
                <text
                  x="60"
                  y="29"
                  textAnchor="middle"
                  fill="#F7F5EF"
                  fontSize="7"
                  fontWeight="700"
                  fontFamily="Manrope, sans-serif"
                >
                  Х
                </text>
                <text
                  x="92"
                  y="62.5"
                  textAnchor="middle"
                  fill="rgba(247,245,239,0.65)"
                  fontSize="7"
                  fontWeight="600"
                  fontFamily="Manrope, sans-serif"
                >
                  З
                </text>
                <text
                  x="60"
                  y="95"
                  textAnchor="middle"
                  fill="rgba(247,245,239,0.65)"
                  fontSize="7"
                  fontWeight="600"
                  fontFamily="Manrope, sans-serif"
                >
                  Ө
                </text>
                <text
                  x="28"
                  y="62.5"
                  textAnchor="middle"
                  fill="rgba(247,245,239,0.65)"
                  fontSize="7"
                  fontWeight="600"
                  fontFamily="Manrope, sans-serif"
                >
                  Б
                </text>

                {/* Rotating needle group (click rotation + subtle smooth glide) */}
                <g
                  style={{
                    transform: `rotate(${activeCompass.angle}deg)`,
                    transformOrigin: '60px 60px',
                    transition: 'transform 550ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <g className="compass-needle-glide">
                    {/* North Terracotta Pointer */}
                    <polygon points="60,24 65,60 55,60" fill="#D6523A" />
                    {/* South Cream Counter-Pointer */}
                    <polygon points="60,96 65,60 55,60" fill="#F7F5EF" fillOpacity="0.82" />
                    {/* Center Pivot */}
                    <circle cx="60" cy="60" r="4" fill="#0A0B0C" stroke="#F7F5EF" strokeWidth="1.5" />
                  </g>
                </g>
              </svg>
            </button>
            <span className="mt-2 font-mono-tabular text-[11px] tracking-[0.2em] uppercase text-[#F7F5EF]/70">
              {activeCompass.label}
            </span>
          </div>

          {/* Mirrored across the central axis */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_72px_1fr] items-start gap-8 md:gap-0">
            {/* Left mirrored block: Right-aligned on desktop */}
            <section className="anim-left text-right md:pr-6 flex flex-col items-end">
              {/* Custom Globe / Direction SVG matching reference precision */}
              <svg
                className="w-9 h-9 mb-4"
                viewBox="0 0 35 34"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <clipPath id="lifeGlobeClip">
                    <circle cx="17.5" cy="17" r="9.8" />
                  </clipPath>
                </defs>
                <circle
                  cx="17.5"
                  cy="17"
                  r="16"
                  stroke="#F9F9F9"
                  strokeWidth="1.8"
                  strokeDasharray="3.6 3"
                />
                <circle cx="17.5" cy="17" r="9.8" fill="#F9F9F9" />
                <g stroke="#0A0B0C" strokeWidth="0.95" clipPath="url(#lifeGlobeClip)">
                  <path d="M11.9 7.2V26.8M17.5 7.2V26.8M23.1 7.2V26.8" />
                  <path d="M7.7 11.4H27.3M7.7 17H27.3M7.7 22.6H27.3" />
                </g>
              </svg>

              {!editingStory ? (
                <>
                  <div className="flex items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => setEditingStory(true)}
                      aria-label="Тайлбар засах"
                      className="p-1 text-white/45 hover:text-[#D6523A] transition-colors cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-[#F9F9F9] max-w-xs">
                      {leftTitle}
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 max-w-xs">
                    {leftDescription}
                  </p>
                  {leftSource.trim() && (
                    <p className="mt-2 text-xs text-white/45 font-mono-tabular">
                      {leftSource}
                    </p>
                  )}
                </>
              ) : (
                <div className="w-full max-w-xs space-y-2 bg-[#121417]/95 border border-white/15 p-3 text-left">
                  <input
                    type="text"
                    value={leftTitle}
                    onChange={(e) => setLeftTitle(e.target.value)}
                    aria-label="Гарчиг"
                    className="w-full bg-[#0a0b0c] border border-white/15 px-2.5 py-1.5 text-xs text-[#F7F5EF] focus:outline-none focus:border-[#D6523A]"
                  />
                  <textarea
                    rows={3}
                    value={leftDescription}
                    onChange={(e) => setLeftDescription(e.target.value)}
                    aria-label="Тайлбар"
                    className="w-full bg-[#0a0b0c] border border-white/15 px-2.5 py-1.5 text-xs text-white/85 focus:outline-none focus:border-[#D6523A] resize-none"
                  />
                  <input
                    type="text"
                    value={leftSource}
                    onChange={(e) => setLeftSource(e.target.value)}
                    aria-label="Эх сурвалж"
                    placeholder="Эх сурвалж (хоосон орхиж болно)"
                    className="w-full bg-[#0a0b0c] border border-white/15 px-2.5 py-1.5 text-xs text-white/75 focus:outline-none focus:border-[#D6523A]"
                  />
                  <button
                    type="button"
                    onClick={() => setEditingStory(false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#D6523A] text-white text-xs font-medium cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Хадгалах
                  </button>
                </div>
              )}
            </section>

            {/* Center axis spacer */}
            <div className="hidden md:flex justify-center pt-3" aria-hidden="true">
              <div className="w-2.5 h-2.5 rounded-full border border-[#D6523A] bg-[#0a0b0c]" />
            </div>

            {/* Right mirrored block: Left-aligned */}
            <section className="anim-right text-left md:pl-6 flex flex-col items-start">
              {/* Custom Stacked Steps SVG matching reference geometry */}
              <svg
                className="w-9 h-10 mb-3"
                viewBox="0 0 35 38"
                fill="none"
                aria-hidden="true"
              >
                <rect x="0.5" y="0.5" width="17" height="9.6" rx="0.5" fill="#F9F9F9" />
                <rect x="10.5" y="13.5" width="13.5" height="10.9" rx="0.5" fill="#F9F9F9" />
                <rect x="17.5" y="28.3" width="17" height="9.7" rx="0.5" fill="#F9F9F9" />
                <g fill="#0A0B0C">
                  <rect x="2.5" y="2.5" width="1.1" height="1.9" />
                  <rect x="5.6" y="2.5" width="1.1" height="1.9" />
                  <rect x="8.7" y="2.5" width="1.1" height="1.9" />
                  <rect x="11.8" y="2.5" width="1.1" height="1.9" />
                  <rect x="14.9" y="2.5" width="1.1" height="1.9" />
                  <rect x="12.5" y="15.2" width="1.1" height="1.9" />
                  <rect x="15.6" y="15.2" width="1.1" height="1.9" />
                  <rect x="18.7" y="15.2" width="1.1" height="1.9" />
                  <rect x="21.8" y="15.2" width="1.1" height="1.9" />
                  <rect x="19.5" y="30.3" width="1.1" height="1.9" />
                  <rect x="22.6" y="30.3" width="1.1" height="1.9" />
                  <rect x="25.7" y="30.3" width="1.1" height="1.9" />
                  <rect x="28.8" y="30.3" width="1.1" height="1.9" />
                  <rect x="31.9" y="30.3" width="1.1" height="1.9" />
                </g>
              </svg>

              {!editingTeam ? (
                <>
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-[#F9F9F9]">
                      {teamName}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setEditingTeam(true)}
                      aria-label="Багийн нэр засах"
                      className="p-1 text-white/45 hover:text-[#D6523A] transition-colors cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 max-w-xs">
                    {teamMembers}
                  </p>
                </>
              ) : (
                <div className="w-full max-w-xs space-y-2 bg-[#121417]/95 border border-white/15 p-3">
                  <input
                    type="text"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    aria-label="Багийн нэр"
                    className="w-full bg-[#0a0b0c] border border-white/15 px-2.5 py-1.5 text-xs text-[#F7F5EF] focus:outline-none focus:border-[#D6523A]"
                  />
                  <input
                    type="text"
                    value={teamMembers}
                    onChange={(e) => setTeamMembers(e.target.value)}
                    aria-label="Гишүүдийн нэр"
                    className="w-full bg-[#0a0b0c] border border-white/15 px-2.5 py-1.5 text-xs text-white/85 focus:outline-none focus:border-[#D6523A]"
                  />
                  <button
                    type="button"
                    onClick={() => setEditingTeam(false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#D6523A] text-white text-xs font-medium cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Хадгалах
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>

        {/* Scroll down action */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onStartPresentation}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#121417]/90 border border-white/15 hover:border-[#D6523A] text-xs font-semibold uppercase tracking-widest text-[#F7F5EF] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Compass className="w-4 h-4 text-[#D6523A]" />
            <span>Танилцуулгыг эхлүүлэх</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
