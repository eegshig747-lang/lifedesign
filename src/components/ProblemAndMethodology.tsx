import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { PROBLEM_OBSERVATIONS, SURVEY_DIMENSIONS } from '../data/presentationData';

export function ProblemAndMethodology() {
  const [researchTab, setResearchTab] = useState<'forms' | 'interview'>('forms');
  const [deskImgError, setDeskImgError] = useState(false);

  return (
    <div className="relative bg-[#0a0b0c]">
      {/* Central vertical Life Map axis */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-white/10"
      />

      {/* SLIDE 02 — The Problem */}
      <section id="slide-02" className="relative py-24 sm:py-32 px-6 sm:px-10 border-t border-white/10">
        <div className="max-w-5xl mx-auto">
          {/* Header centered on axis */}
          <div className="text-center max-w-2xl mx-auto bg-[#0a0b0c] px-4 py-2">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6523A]">
              I. Асуудлыг танилцуулах · 02
            </p>
            <h2
              className="mt-3 font-display font-bold uppercase text-[#F7F5EF] leading-[1.02]"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.3rem)', textWrap: 'balance' }}
            >
              Бидний анзаарсан асуудал
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/80">
              Залуус ирээдүйнхээ талаар боддог, зорилго тавьдаг. Гэхдээ тэр зорилгоо бодит үйлдэл болгох явцад гацдаг.
            </p>
          </div>

          {/* 5 friction nodes mirrored left & right along central Life Map trajectory */}
          <div className="mt-16 space-y-6 md:space-y-8 relative">
            {PROBLEM_OBSERVATIONS.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.step}
                  className="grid grid-cols-1 md:grid-cols-[1fr_56px_1fr] items-center gap-4 md:gap-0"
                >
                  {/* Left slot */}
                  <div className={`${isLeft ? 'md:text-right md:pr-8' : 'hidden md:block'}`}>
                    {isLeft && (
                      <div className="inline-block w-full md:max-w-md bg-[#121417] border border-white/10 p-5 sm:p-6">
                        <div className="flex items-center md:justify-end gap-2 text-xs font-mono-tabular text-[#D6523A]">
                          <span>Үе шат {item.step}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-white/55">{item.label}</span>
                        </div>
                        <p className="mt-2 text-sm sm:text-base font-medium text-[#F7F5EF] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Center waypoint node */}
                  <div className="hidden md:flex justify-center">
                    <div
                      className={`w-8 h-8 flex items-center justify-center font-mono-tabular text-xs border ${
                        idx >= 2
                          ? 'bg-[#171A1E] border-[#D6523A] text-[#D6523A]'
                          : 'bg-[#121417] border-white/25 text-white/80'
                      }`}
                    >
                      {item.step}
                    </div>
                  </div>

                  {/* Right slot */}
                  <div className={`${!isLeft ? 'md:text-left md:pl-8' : 'hidden md:block'}`}>
                    {!isLeft && (
                      <div className="inline-block w-full md:max-w-md bg-[#121417] border border-white/10 p-5 sm:p-6">
                        <div className="flex items-center gap-2 text-xs font-mono-tabular text-[#D6523A]">
                          <span>Үе шат {item.step}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-white/55">{item.label}</span>
                        </div>
                        <p className="mt-2 text-sm sm:text-base font-medium text-[#F7F5EF] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Core Question Pull Quote */}
          <div className="mt-16 max-w-3xl mx-auto bg-[#0a0b0c] border-y border-white/15 py-9 px-4 text-center">
            <p className="text-xs uppercase tracking-[0.22em] text-[#D6523A] font-semibold">
              Гол асуулт
            </p>
            <blockquote
              className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#F7F5EF] leading-snug"
              style={{ textWrap: 'balance' }}
            >
              “Залуус ирээдүйдээ хүрэхийг хүсдэг хэр нь яагаад өнөөдөр бодит алхам хийж чаддаггүй вэ?”
            </blockquote>
          </div>
        </div>
      </section>

      {/* SLIDE 03 — Research Methodology */}
      <section id="slide-03" className="relative py-24 sm:py-32 px-6 sm:px-10 border-t border-white/10 bg-[#0d0f12]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6523A]">
                I. Асуудлыг танилцуулах · 03
              </p>
              <h2
                className="mt-3 font-display font-bold uppercase text-[#F7F5EF]"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)' }}
              >
                Судалгааны арга
              </h2>
            </div>
            <p className="text-sm text-white/65 max-w-md leading-relaxed">
              Тоон асуулга болон чанарын ярилцлагыг хослуулан 18–25 насны залуусын бодит зан төлөвийг судалсан.
            </p>
          </div>

          {/* Big Metric Row + Scope Summary */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#121417] border border-white/10 p-6">
                  <div className="font-display text-5xl sm:text-6xl font-bold text-[#F7F5EF] tabular-nums">
                    17
                  </div>
                  <div className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#D6523A]">
                    Google Forms
                  </div>
                  <p className="mt-1 text-sm text-white/75">Оролцогчийн хариулт</p>
                </div>

                <div className="bg-[#121417] border border-white/10 p-6">
                  <div className="font-display text-5xl sm:text-6xl font-bold text-[#F7F5EF] tabular-nums">
                    5
                  </div>
                  <div className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#D6523A]">
                    Гүнзгий ярилцлага
                  </div>
                  <p className="mt-1 text-sm text-white/75">Storytelling interview</p>
                </div>
              </div>

              <dl className="bg-[#121417] border border-white/10 divide-y divide-white/10">
                <div className="p-5 flex flex-col sm:flex-row sm:justify-between gap-2">
                  <dt className="text-xs uppercase tracking-wider text-white/50">Зорилтот бүлэг</dt>
                  <dd className="text-sm font-medium text-[#F7F5EF]">18–25 насны залуус</dd>
                </div>
                <div className="p-5 flex flex-col gap-1.5">
                  <dt className="text-xs uppercase tracking-wider text-white/50">Судалсан зүйл</dt>
                  <dd className="text-sm text-white/80 leading-relaxed">
                    Ирээдүйн зорилго, төлөвлөлт, хэрэгжүүлэлт, саад бэрхшээл, ахицын хяналт.
                  </dd>
                </div>
                <div className="p-5 flex flex-col sm:flex-row sm:justify-between gap-2">
                  <dt className="text-xs uppercase tracking-wider text-white/50">Арга</dt>
                  <dd className="text-sm font-medium text-[#F7F5EF]">Тоон асуулга + чанарын ярилцлага</dd>
                </div>
              </dl>
            </div>

            {/* Right visual artifact: Interactive Survey & Interview Process Preview */}
            <div className="lg:col-span-7 bg-[#121417] border border-white/10 flex flex-col justify-between overflow-hidden">
              <div className="relative h-52 sm:h-60 overflow-hidden border-b border-white/10">
                {!deskImgError ? (
                  <img
                    src="/src/assets/images/research_interview_desk_1797272626170.jpg"
                    alt="Ярилцлага болон судалгааны тэмдэглэлийн дэвтэр, ширээний гэрэл"
                    referrerPolicy="no-referrer"
                    onError={() => setDeskImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full bg-[#171A1E] flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-white/30" />
                  </div>
                )}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, rgba(18,20,23,0.95) 0%, rgba(18,20,23,0.2) 60%)',
                  }}
                />
                <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-white/75 font-medium">
                    Судалгааны баримтжуулалт · 18–25 нас
                  </span>
                  <div className="inline-flex bg-[#0a0b0c]/90 border border-white/15 p-1">
                    <button
                      type="button"
                      onClick={() => setResearchTab('forms')}
                      className={`px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        researchTab === 'forms'
                          ? 'bg-[#D6523A] text-white'
                          : 'text-white/65 hover:text-white'
                      }`}
                    >
                      Google Forms бүтэц
                    </button>
                    <button
                      type="button"
                      onClick={() => setResearchTab('interview')}
                      className={`px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        researchTab === 'interview'
                          ? 'bg-[#D6523A] text-white'
                          : 'text-white/65 hover:text-white'
                      }`}
                    >
                      Ярилцлагын үйл явц
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 flex-1">
                {researchTab === 'forms' ? (
                  <div className="space-y-3">
                    <p className="text-xs uppercase tracking-wider text-white/50">
                      Асуулгын 4 үндсэн чиглэл (17 оролцогч)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {SURVEY_DIMENSIONS.map((d, i) => (
                        <div key={d.id} className="bg-[#0a0b0c] border border-white/10 p-3.5">
                          <div className="text-xs font-mono-tabular text-[#D6523A]">0{i + 1}. {d.title}</div>
                          <p className="mt-1 text-xs text-white/75 leading-relaxed">{d.questionPrompt}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-xs uppercase tracking-wider text-white/50">
                      Storytelling ярилцлагын дараалал (5 оролцогч)
                    </p>
                    <ol className="space-y-2.5 pt-1 text-sm text-white/80">
                      <li className="flex items-start gap-3">
                        <span className="font-mono-tabular text-xs text-[#D6523A] pt-0.5">01</span>
                        <span>Сүүлд тавьсан ирээдүйн зорилго болон түүний сэдлийг яриулах</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="font-mono-tabular text-xs text-[#D6523A] pt-0.5">02</span>
                        <span>Төлөвлөсөн зүйлээ хаана тэмдэглэсэн, анхны алхмаа яаж эхлүүлснийг тодруулах</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="font-mono-tabular text-xs text-[#D6523A] pt-0.5">03</span>
                        <span>Чухам аль мөчид тасалдсан буюу хойшлуулах шийдвэрт хүрснийг шинжлэх</span>
                      </li>
                    </ol>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
