import { useState } from 'react';
import { SURVEY_DIMENSIONS, INTERVIEW_STORIES, KEY_INSIGHTS } from '../data/presentationData';

export function ResearchFindings() {
  const [activeDimension, setActiveDimension] = useState(SURVEY_DIMENSIONS[0].id);
  const [activePerson, setActivePerson] = useState(INTERVIEW_STORIES[0].id);

  const selectedDimension =
    SURVEY_DIMENSIONS.find((d) => d.id === activeDimension) ?? SURVEY_DIMENSIONS[0];
  const selectedStory =
    INTERVIEW_STORIES.find((p) => p.id === activePerson) ?? INTERVIEW_STORIES[0];

  return (
    <div className="relative bg-[#0a0b0c]">
      {/* SLIDE 04 — Google Forms Quantitative Survey Findings */}
      <section id="slide-04" className="relative py-24 sm:py-32 px-6 sm:px-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6523A]">
                II. Судалгааны үр дүн · 04
              </p>
              <h2
                className="mt-3 font-display font-bold uppercase text-[#F7F5EF]"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)' }}
              >
                Google Forms — Тоон судалгааны үр дүн
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-white/60 max-w-md leading-relaxed">
              17 оролцогчийн хариултаас ажиглагдсан 4 үндсэн чиглэл.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: 4-dimension structured table */}
            <div className="lg:col-span-7 bg-[#121417] border border-white/10 overflow-hidden">
              <div className="grid grid-cols-12 px-5 py-3.5 border-b border-white/10 text-[11px] uppercase tracking-wider text-white/45">
                <div className="col-span-5">Судалгааны үзүүлэлт</div>
                <div className="col-span-7">Харуулах мэдээлэл</div>
              </div>
              <div className="divide-y divide-white/10">
                {SURVEY_DIMENSIONS.map((item, idx) => {
                  const isActive = item.id === activeDimension;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveDimension(item.id)}
                      className={`w-full text-left grid grid-cols-12 px-5 py-4 items-center transition-colors cursor-pointer ${
                        isActive ? 'bg-[#171A1E]' : 'hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="col-span-5 flex items-center gap-3 pr-2">
                        <span
                          className={`font-mono-tabular text-xs ${
                            isActive ? 'text-[#D6523A]' : 'text-white/40'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-semibold text-[#F7F5EF]">{item.title}</span>
                      </div>
                      <div className="col-span-7 flex items-center justify-between gap-4">
                        <span className="text-sm text-white/75">{item.metric}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Selected dimension qualitative trend */}
            <div className="lg:col-span-5 bg-[#121417] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#D6523A] font-semibold">
                  Ажиглагдсан гол хандлага
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold uppercase text-[#F7F5EF]">
                  {selectedDimension.title}
                </h3>
                <p className="mt-1 text-xs text-white/50">{selectedDimension.metric}</p>

                <p className="mt-6 text-base leading-relaxed text-white/85">
                  {selectedDimension.trend}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 space-y-2.5">
                <p className="text-xs uppercase tracking-wider text-white/45">
                  Нийт хариултуудын ерөнхий дүр зураг
                </p>
                <ul className="space-y-2 text-xs text-white/70 leading-relaxed">
                  <li>· Зорилгоо мэддэг ч хэрэгжүүлэх алхмаа тодорхойлоогүй.</li>
                  <li>· Төлөвлөгөөг толгойдоо, утасны тэмдэглэл эсвэл дэвтэрт хадгалдаг.</li>
                  <li>· Цаг, мөнгө, өөртөө итгэлгүй байдал, хойшлуулах саад дурдагдсан.</li>
                  <li>· Ахицаа тогтмол хэмжих, шалгах тал дээр хүндрэлтэй.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 05 — Interview Results: Real Stories */}
      <section id="slide-05" className="relative py-24 sm:py-32 px-6 sm:px-10 border-t border-white/10 bg-[#0d0f12]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6523A]">
                II. Судалгааны үр дүн · 05
              </p>
              <h2
                className="mt-3 font-display font-bold uppercase text-[#F7F5EF]"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)' }}
              >
                Ярилцлагын үр дүн — Бодит түүхүүд
              </h2>
            </div>
            <p className="text-sm text-white/65">
              5 оролцогчийн бодит туршлага ба төлөвлөгөө гацах мөчүүд
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Selector list */}
            <div className="lg:col-span-5 space-y-2.5">
              {INTERVIEW_STORIES.map((person) => {
                const isActive = person.id === activePerson;
                return (
                  <button
                    key={person.id}
                    type="button"
                    onClick={() => setActivePerson(person.id)}
                    className={`w-full text-left p-4 border transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                      isActive
                        ? 'bg-[#171A1E] border-[#D6523A]/80 text-[#F7F5EF]'
                        : 'bg-[#121417] border-white/10 text-white/70 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-mono-tabular text-[#D6523A]">{person.person}</div>
                      <div className="text-sm font-semibold mt-0.5">{person.headline}</div>
                    </div>
                    <span className="text-xs font-mono-tabular text-white/40 shrink-0">
                      {isActive ? 'Сонгосон' : 'Үзэх'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Story detail panel */}
            <div className="lg:col-span-7 bg-[#121417] border border-white/10 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-white/55">
                  <span className="font-mono-tabular text-[#D6523A] font-semibold">
                    {selectedStory.person}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Storytelling interview</span>
                  <span aria-hidden="true">·</span>
                  <span>Зорилго: {selectedStory.goalExample}</span>
                </div>

                <h3
                  className="mt-5 font-display text-3xl sm:text-4xl font-bold uppercase text-[#F7F5EF]"
                  style={{ textWrap: 'balance' }}
                >
                  {selectedStory.headline}
                </h3>

                <p className="mt-6 text-lg leading-relaxed text-white/85">
                  {selectedStory.story}
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/45">
                    Тасалдлын цэг
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-[#F7F5EF]">
                    {selectedStory.breakpoint}
                  </div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/45">
                    Ерөнхий хэв маяг
                  </div>
                  <div className="mt-1.5 text-sm text-white/75">
                    Хүсэл эрмэлзэл байгаа ч өдөр тутмын тогтолцоо дутагддаг
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 06 — Key Insights */}
      <section id="slide-06" className="relative py-24 sm:py-32 px-6 sm:px-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6523A]">
              II. Судалгааны үр дүн · 06
            </p>
            <h2
              className="mt-3 font-display font-bold uppercase text-[#F7F5EF]"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)' }}
            >
              Судалгааны гол нээлт
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/70">
              Ярилцлага болон асуулгын мэдээллийг нэгтгэхэд дараах гурван зөрүү тодорч байна.
            </p>
          </div>

          {/* Three Gap Transitions */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {KEY_INSIGHTS.map((insight) => (
              <article
                key={insight.index}
                className="bg-[#121417] border border-white/10 p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-tabular text-xs text-[#D6523A] font-semibold">
                    {insight.index}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold uppercase text-[#F7F5EF]">
                    {insight.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/75">
                    {insight.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Key Insight Hypothesis Statement */}
          <div className="mt-14 max-w-4xl mx-auto border-y border-white/15 py-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6523A]">
              Гол Insight · Таамаглал
            </p>
            <blockquote
              className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#F7F5EF] leading-snug"
              style={{ textWrap: 'balance' }}
            >
              “Залуусд заавал шинэ зорилго хэрэгтэй биш. Харин байгаа зорилгоо жижиг алхам болгон хувиргаж, хэрэгжүүлж, ахицаа хянах тогтолцоо хэрэгтэй байж магадгүй.”
            </blockquote>
          </div>
        </div>
      </section>
    </div>
  );
}
