import { useState } from 'react';
import { Check, Compass, ArrowUp } from 'lucide-react';
import {
  BEFORE_METRICS,
  TESTING_TASKS,
  USABILITY_OBSERVATIONS,
  SAMPLE_GOALS_PROTOTYPE,
  AFTER_OUTCOMES,
  BEFORE_AFTER_COMPARISON,
  USER_FEEDBACK,
  IMPROVEMENT_ITEMS,
  ZUG_SIX_STEPS,
  CONCLUSION_INSIGHTS,
  CONCLUSION_NEXT_STEPS,
} from '../data/presentationData';

interface TestingAndResultsProps {
  onBackToTop: () => void;
}

export function TestingAndResults({ onBackToTop }: TestingAndResultsProps) {
  const [bannerError, setBannerError] = useState(false);
  const [zugImgError, setZugImgError] = useState(false);
  const [activeZugStep, setActiveZugStep] = useState(ZUG_SIX_STEPS[1].step);
  const [selectedGoalId, setSelectedGoalId] = useState(SAMPLE_GOALS_PROTOTYPE[0].id);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    SAMPLE_GOALS_PROTOTYPE.forEach((g) =>
      g.steps.forEach((s) => {
        init[s.id] = s.defaultDone;
      }),
    );
    return init;
  });

  const activeGoal =
    SAMPLE_GOALS_PROTOTYPE.find((g) => g.id === selectedGoalId) ?? SAMPLE_GOALS_PROTOTYPE[0];
  const completedCount = activeGoal.steps.filter((s) => checkedSteps[s.id]).length;
  const progressPct = Math.round((completedCount / activeGoal.steps.length) * 100);

  const toggleStep = (stepId: string) => {
    setCheckedSteps((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  return (
    <div className="relative bg-[#0a0b0c]">
      {/* Visual Part IV Transition Banner */}
      <div className="relative h-72 sm:h-80 w-full overflow-hidden border-t border-white/10">
        {!bannerError ? (
          <img
            src="/src/assets/images/testing_prototype_journey_1797272626538.jpg"
            alt="Харанхуй усан дээрх чулуун алхмуудын зам — жижиг алхмаар зорилгод хүрэх дүрслэл"
            referrerPolicy="no-referrer"
            onError={() => setBannerError(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-[#121417]" />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10,11,12,0.85) 0%, rgba(10,11,12,0.45) 50%, rgba(10,11,12,0.98) 100%)',
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto h-full px-6 sm:px-10 flex flex-col justify-end pb-10">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D6523A]">
            IV. Шийдэл ба туршилт · ЗҮГ ба Луужин
          </p>
          <h2
            className="mt-2 font-display font-bold uppercase text-[#F7F5EF]"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)' }}
          >
            ЗҮГ — Өөрийн зүгээ ол
          </h2>
        </div>
      </div>

      {/* SLIDE SOLUTION — ЗҮГ ба ЛУУЖИН */}
      <section id="slide-solution" className="relative py-20 sm:py-28 px-6 sm:px-10 border-b border-white/10 bg-[#0d0f12]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6523A]">
                IV. Шийдэл · 09
              </p>
              <h3
                className="mt-3 font-display font-bold uppercase text-[#F7F5EF]"
                style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)' }}
              >
                Манай шийдэл: ЗҮГ сайт ба ЛУУЖИН
              </h3>
            </div>
            <p className="text-sm text-white/75 max-w-lg leading-relaxed">
              Хэрэглэгч <span className="text-[#F7F5EF] font-semibold">Луужин</span>-гаар дамжуулан өнөөдөр хаана байгаагаа үнэлж, ажил амьдралын үзэл санаагаа тодорхойлон, дараагийн жижиг алхмаа сонгодог.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Real Product Screenshot */}
            <div className="lg:col-span-7 bg-[#121417] border border-white/15 overflow-hidden flex flex-col justify-between">
              <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between text-xs text-white/55 font-mono-tabular">
                <span>ЗҮГ · LIFE DESIGN</span>
                <span>zuglife.pages.dev</span>
              </div>
              <div className="relative bg-[#0a0b0c] flex-1 flex items-center justify-center">
                {!zugImgError ? (
                  <img
                    src="/assets/aistudio/Screenshot_2026-12-15_at_02.44.49_ed3ec578.png"
                    alt="ЗҮГ · Life Design вэбсайтын Луужин болон 6 алхмын дэлгэцийн зураг"
                    referrerPolicy="no-referrer"
                    onError={() => setZugImgError(true)}
                    className="w-full h-auto object-contain"
                  />
                ) : (
                  <div className="p-12 text-center text-white/50 text-sm">
                    ЗҮГ · Луужин дэлгэц
                  </div>
                )}
              </div>
            </div>

            {/* Luujin & 6 Steps Breakdown */}
            <div className="lg:col-span-5 bg-[#121417] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-mono-tabular uppercase tracking-[0.18em] text-[#D6523A]">
                  <Compass className="w-4 h-4" />
                  <span>Гол цөм: Луужин · 6 алхам</span>
                </div>
                <h4 className="mt-3 font-display text-2xl font-bold uppercase text-[#F7F5EF]">
                  Өөрийн зүгээ ол.
                </h4>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">
                  Амьдралынхаа дөрвөн талыг үнэлээд, энэ долоо хоногт турших нэг жижиг алхмаа сонгох 6 үе шаттай замнал.
                </p>

                <div className="mt-6 space-y-2">
                  {ZUG_SIX_STEPS.map((item) => {
                    const isActive = item.step === activeZugStep;
                    const isLuujin = item.step === '02';
                    return (
                      <button
                        key={item.step}
                        type="button"
                        onClick={() => setActiveZugStep(item.step)}
                        className={`w-full text-left px-4 py-3 border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                          isActive
                            ? 'bg-[#171A1E] border-[#D6523A] text-[#F7F5EF]'
                            : 'bg-[#0a0b0c] border-white/10 text-white/75 hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`font-mono-tabular text-xs ${
                              isActive || isLuujin ? 'text-[#D6523A]' : 'text-white/45'
                            }`}
                          >
                            {item.step}
                          </span>
                          <span className="text-sm font-semibold">{item.title}</span>
                        </div>
                        <span className="text-xs text-white/55">{item.subtitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <p className="mt-6 pt-4 border-t border-white/10 text-xs text-white/50">
                Луужин (02) нь хэрэглэгчийн ажил ба амьдралын үзэл санааг холбогч гол зангилаа юм.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 09 — Testing Overview & Before State */}
      <section id="slide-09" className="relative py-20 sm:py-28 px-6 sm:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6523A]">
                IV. Шийдэл ба туршилт · 10
              </p>
              <h3
                className="mt-3 font-display font-bold uppercase text-[#F7F5EF]"
                style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)' }}
              >
                Туршилт
              </h3>
            </div>
            <p className="text-sm text-white/75 max-w-lg leading-relaxed">
              LIFE DESIGN систем нь залуусын ирээдүйн зорилгыг тодорхойлох, жижиг алхам болгон төлөвлөх, хэрэгжилтээ хянахад тусалж чадаж байгаа эсэхийг шалгасан.
            </p>
          </div>

          {/* 4 Testing Parameters */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#121417] border border-white/10 p-6">
              <div className="font-display text-4xl font-bold text-[#F7F5EF] tabular-nums">12</div>
              <div className="mt-2 text-xs uppercase tracking-wider text-white/55">Оролцогч</div>
            </div>
            <div className="bg-[#121417] border border-white/10 p-6">
              <div className="font-display text-4xl font-bold text-[#F7F5EF] tabular-nums">7 хоног</div>
              <div className="mt-2 text-xs uppercase tracking-wider text-white/55">Туршилтын хугацаа</div>
            </div>
            <div className="bg-[#121417] border border-white/10 p-6">
              <div className="font-display text-4xl font-bold text-[#F7F5EF] tabular-nums">18–22</div>
              <div className="mt-2 text-xs uppercase tracking-wider text-white/55">Насны хүрээ</div>
            </div>
            <div className="bg-[#121417] border border-white/10 p-6">
              <div className="font-display text-4xl font-bold text-[#D6523A] tabular-nums">3 үе шат</div>
              <div className="mt-2 text-xs uppercase tracking-wider text-white/55">Before · Testing · After</div>
            </div>
          </div>

          {/* Before Metrics Table */}
          <div className="mt-10 bg-[#121417] border border-white/10 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-white/10">
              <div>
                <h4 className="font-display text-xl font-bold uppercase text-[#F7F5EF]">
                  Before — Туршилтын өмнөх нөхцөл
                </h4>
                <p className="text-xs text-white/55 mt-1">12 оролцогчийн жишиг хариулт</p>
              </div>
              <p className="text-xs text-white/75 max-w-md">
                Гол ажиглалт: Оролцогчдын ихэнх нь ирээдүйн зорилготой боловч зорилгоо хэрэгжүүлэх системтэй арга барил сул байна.
              </p>
            </div>

            <div className="mt-6 space-y-4">
              {BEFORE_METRICS.map((row) => (
                <div key={row.label} className="grid grid-cols-1 sm:grid-cols-12 items-center gap-3">
                  <div className="sm:col-span-5 text-sm text-[#F7F5EF]">{row.label}</div>
                  <div className="sm:col-span-5 h-2.5 bg-[#0a0b0c] border border-white/10 overflow-hidden">
                    <div
                      className="h-full bg-[#F7F5EF]/80"
                      style={{ width: `${row.percent}%` }}
                    />
                  </div>
                  <div className="sm:col-span-2 text-right font-mono-tabular text-xs text-white/80">
                    {row.count} ({row.percent}%)
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 10 — User Testing & Interactive Life Map Prototype */}
      <section id="slide-10" className="relative py-20 sm:py-28 px-6 sm:px-10 border-t border-white/10 bg-[#0d0f12]">
        <div className="max-w-6xl mx-auto">
          <div className="pb-10 border-b border-white/10">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6523A]">
              IV. Шийдэл ба туршилт · 11
            </p>
            <h3
              className="mt-3 font-display font-bold uppercase text-[#F7F5EF]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)' }}
            >
              User Testing — Сайтын туршилт
            </h3>
            <p className="mt-2 text-sm text-white/70">
              12 оролцогчид ЗҮГ (LIFE DESIGN) сайтыг ашиглуулж 5 үндсэн даалгавар өгсөн.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Tasks + Usability Observations */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#121417] border border-white/10 p-6">
                <h4 className="text-xs uppercase tracking-[0.18em] text-[#D6523A] font-semibold">
                  Туршилтын 5 даалгавар
                </h4>
                <ol className="mt-4 space-y-2.5 text-sm text-white/85">
                  {TESTING_TASKS.map((task, idx) => (
                    <li key={task} className="flex items-start gap-3">
                      <span className="font-mono-tabular text-xs text-[#D6523A] pt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-[#121417] border border-white/10 p-6">
                <h4 className="text-xs uppercase tracking-[0.18em] text-white/55 font-semibold">
                  Ашиглалтын үеийн ажиглалт (12 оролцогч)
                </h4>
                <div className="mt-4 divide-y divide-white/10">
                  {USABILITY_OBSERVATIONS.map((obs) => (
                    <div key={obs.observation} className="py-3 flex items-center justify-between gap-4">
                      <span className="text-sm text-white/85">{obs.observation}</span>
                      <span className="font-mono-tabular text-sm font-semibold text-[#F7F5EF] shrink-0">
                        {obs.count}/{obs.total}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Interactive LIFE DESIGN Life Map Prototype Demo */}
            <div className="lg:col-span-7 bg-[#121417] border border-white/15 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#D6523A] font-semibold">
                    Интерактив туршилтын загвар · Сонгосон зорилгын жишээ
                  </p>
                  <h4 className="mt-1 font-display text-2xl font-bold uppercase text-[#F7F5EF]">
                    Зорилго → Жижиг алхам → Ахицын бүртгэл
                  </h4>
                </div>
                <span className="font-mono-tabular text-xs text-white/60">
                  Ахиц: {progressPct}% ({completedCount}/{activeGoal.steps.length})
                </span>
              </div>

              {/* 5 Goal Selector Buttons */}
              <div className="mt-5 flex flex-wrap gap-2">
                {SAMPLE_GOALS_PROTOTYPE.map((goal) => {
                  const isActive = goal.id === selectedGoalId;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => setSelectedGoalId(goal.id)}
                      className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#D6523A] border-[#D6523A] text-white'
                          : 'bg-[#0a0b0c] border-white/15 text-white/75 hover:border-white/35 hover:text-white'
                      }`}
                    >
                      {goal.title}
                    </button>
                  );
                })}
              </div>

              {/* Active Goal Micro-step Map */}
              <div className="mt-6 bg-[#0a0b0c] border border-white/10 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <div>
                    <div className="text-xs text-white/45">Сонгосон зорилго</div>
                    <div className="text-base font-semibold text-[#F7F5EF] mt-0.5">
                      {activeGoal.title}
                    </div>
                  </div>
                  <div className="font-mono-tabular text-xs text-[#D6523A]">
                    {activeGoal.timeframe}
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-4 h-1.5 bg-[#171A1E] overflow-hidden">
                  <div
                    className="h-full bg-[#D6523A] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <div className="mt-5 space-y-3">
                  {activeGoal.steps.map((step, idx) => {
                    const done = !!checkedSteps[step.id];
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => toggleStep(step.id)}
                        className={`w-full text-left p-3.5 border transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                          done
                            ? 'bg-[#171A1E] border-[#D6523A]/50 text-[#F7F5EF]'
                            : 'bg-[#121417] border-white/10 text-white/80 hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 w-4 h-4 shrink-0 border flex items-center justify-center ${
                              done
                                ? 'bg-[#D6523A] border-[#D6523A] text-white'
                                : 'border-white/30 bg-transparent'
                            }`}
                          >
                            {done && <Check className="w-3 h-3" />}
                          </span>
                          <div>
                            <span className="text-xs font-mono-tabular text-white/45 mr-2">
                              Алхам 0{idx + 1}
                            </span>
                            <span className={`text-sm ${done ? 'line-through text-white/60' : ''}`}>
                              {step.text}
                            </span>
                          </div>
                        </div>
                        <span className="font-mono-tabular text-xs text-white/50 shrink-0">
                          {step.duration}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-4 text-xs text-white/45">
                  Алхмууд дээр дарж 7 хоногийн ахицын бүртгэлийг шууд туршиж болно.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 11 — After: 7-Day Results & Before/After Comparison */}
      <section id="slide-11" className="relative py-20 sm:py-28 px-6 sm:px-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6523A]">
                IV. Шийдэл ба туршилт · 12
              </p>
              <h3
                className="mt-3 font-display font-bold uppercase text-[#F7F5EF]"
                style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)' }}
              >
                After — 7 хоногийн дараах үр дүн
              </h3>
            </div>
            <p className="text-sm text-white/65">12 оролцогчийн 7 хоногийн дараах гол үзүүлэлтүүд</p>
          </div>

          {/* 5 Outcomes Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {AFTER_OUTCOMES.map((item) => (
              <div key={item.label} className="bg-[#121417] border border-white/10 p-5 flex flex-col justify-between">
                <div>
                  <div className="font-display text-4xl font-bold text-[#F7F5EF] tabular-nums">
                    {item.percent}
                  </div>
                  <div className="mt-1 font-mono-tabular text-xs text-[#D6523A]">{item.ratio}</div>
                </div>
                <p className="mt-4 text-xs sm:text-sm text-white/80 leading-relaxed">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Before & After Comparable Table */}
          <div className="mt-10 bg-[#121417] border border-white/10 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-white/10">
              <h4 className="font-display text-xl font-bold uppercase text-[#F7F5EF]">
                Before & After харьцуулалт
              </h4>
              <p className="text-xs text-white/55">
                Ижил утгаар харьцуулагдсан хэмжүүрүүд
              </p>
            </div>

            <div className="mt-6 space-y-6">
              {BEFORE_AFTER_COMPARISON.map((row) => (
                <div key={row.metric} className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  <div className="lg:col-span-4 text-sm font-medium text-[#F7F5EF]">{row.metric}</div>
                  <div className="lg:col-span-6 space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="w-12 text-[11px] font-mono-tabular text-white/50">Before</span>
                      <div className="flex-1 h-2 bg-[#0a0b0c] border border-white/10 overflow-hidden">
                        <div
                          className="h-full bg-white/35"
                          style={{ width: `${row.beforeVal}%` }}
                        />
                      </div>
                      <span className="w-14 text-right font-mono-tabular text-xs text-white/65">
                        {row.before}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-12 text-[11px] font-mono-tabular text-[#D6523A]">After</span>
                      <div className="flex-1 h-2 bg-[#0a0b0c] border border-white/10 overflow-hidden">
                        <div
                          className="h-full bg-[#D6523A]"
                          style={{ width: `${row.afterVal}%` }}
                        />
                      </div>
                      <span className="w-14 text-right font-mono-tabular text-xs font-semibold text-[#F7F5EF]">
                        {row.after}
                      </span>
                    </div>
                  </div>
                  <div className="lg:col-span-2 text-right font-mono-tabular text-xs text-[#D6523A]">
                    {row.beforeVal > 0
                      ? `+${(row.afterVal - row.beforeVal).toFixed(1)}%`
                      : `+${row.after}`}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 12 — User Feedback, Improvements & Conclusion */}
      <section id="slide-12" className="relative py-20 sm:py-28 px-6 sm:px-10 border-t border-white/10 bg-[#0d0f12]">
        <div className="max-w-6xl mx-auto">
          <div className="pb-10 border-b border-white/10">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6523A]">
              IV. Шийдэл ба туршилт · 13
            </p>
            <h3
              className="mt-3 font-display font-bold uppercase text-[#F7F5EF]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)' }}
            >
              Хэрэглэгчийн санал хүсэлт ба дүгнэлт
            </h3>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* User Feedback Quotes */}
            <div className="lg:col-span-7 bg-[#121417] border border-white/10 divide-y divide-white/10">
              <div className="p-5 border-b border-white/10 flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-white/55 font-semibold">
                  Ярилцлага ба санал хүсэлт
                </span>
                <span className="font-mono-tabular text-xs text-white/40">User 01 – User 05</span>
              </div>
              {USER_FEEDBACK.map((fb) => (
                <div key={fb.user} className="p-5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5">
                  <span className="font-mono-tabular text-xs text-[#D6523A] shrink-0 w-16">
                    {fb.user}
                  </span>
                  <p className="text-sm text-white/85 leading-relaxed">{fb.comment}</p>
                </div>
              ))}
            </div>

            {/* Improvements */}
            <div className="lg:col-span-5 bg-[#121417] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h4 className="text-xs uppercase tracking-[0.18em] text-[#D6523A] font-semibold">
                  Сайжруулах шаардлагатай зүйлс
                </h4>
                <ul className="mt-5 space-y-3.5 text-sm text-white/85">
                  {IMPROVEMENT_ITEMS.map((item, idx) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="font-mono-tabular text-xs text-[#D6523A] pt-0.5">
                        0{idx + 1}
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 pt-5 border-t border-white/10 text-xs text-white/45">
                Дараагийн хувилбарын хөгжүүлэлтийн чиглэл
              </div>
            </div>
          </div>

          {/* Final Testing Conclusion */}
          <div className="mt-12 bg-[#171A1E] border border-[#D6523A]/50 p-8 sm:p-10">
            <div className="flex items-center gap-2.5 text-xs font-mono-tabular uppercase tracking-[0.2em] text-[#D6523A]">
              <Compass className="w-4 h-4" />
              <span>TESTING RESULTS · Туршилтын дүгнэлт</span>
            </div>
            <p
              className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#F7F5EF] leading-snug"
              style={{ textWrap: 'balance' }}
            >
              LIFE DESIGN системийг 12 оюутанд 7 хоногийн хугацаанд туршсан гэж үзэхэд оролцогчдын 75% нь эхний алхмаа хэрэгжүүлж, 66.7% нь төлөвлөсөн алхмаасаа дор хаяж нэгийг биелүүлсэн байна.
            </p>
            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-4xl">
              Үүнээс зорилгыг жижиг алхам болгон төлөвлөх, ахицаа хянах боломж нь хэрэглэгчийн үйлдлийг дэмжих боломжтой гэсэн таамаглал гарч байна.
            </p>
          </div>
        </div>
      </section>

      {/* VI. CONCLUSION — Дүгнэлт ба дараагийн алхам */}
      <section id="slide-conclusion" className="relative py-24 sm:py-32 px-6 sm:px-10 border-t border-white/10 bg-[#0a0b0c]">
        <div className="max-w-6xl mx-auto">
          <div className="pb-10 border-b border-white/10">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6523A]">
              VI. Conclusion · Дүгнэлт
            </p>
            <h2
              className="mt-3 font-display font-bold uppercase text-[#F7F5EF]"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.3rem)' }}
            >
              Дүгнэлт ба дараагийн алхам
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Бид юу ойлгосон бэ? */}
            <div className="bg-[#121417] border border-white/10 p-7 sm:p-9">
              <h3 className="font-display text-2xl font-bold uppercase text-[#F7F5EF]">
                Бид юу ойлгосон бэ?
              </h3>
              <ul className="mt-6 space-y-4 text-sm sm:text-base text-white/85 leading-relaxed">
                {CONCLUSION_INSIGHTS.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span className="font-mono-tabular text-xs text-[#D6523A] pt-1">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Дараагийн алхам */}
            <div className="bg-[#121417] border border-white/10 p-7 sm:p-9">
              <h3 className="font-display text-2xl font-bold uppercase text-[#F7F5EF]">
                Дараагийн алхам
              </h3>
              <ol className="mt-6 space-y-4 text-sm sm:text-base text-white/85 leading-relaxed">
                {CONCLUSION_NEXT_STEPS.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <span className="font-mono-tabular text-xs text-[#D6523A] pt-1">
                      {idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Closing Brand Statement */}
          <div className="mt-16 border-y border-white/15 py-14 text-center">
            <p className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#F7F5EF]">
              ЗҮГ · LIFE DESIGN
            </p>
            <p className="mt-4 text-sm sm:text-base uppercase tracking-[0.22em] text-white/60">
              Design your goals. Build your future.
            </p>
            <p className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#D6523A]">
              Ирээдүйгээ төлөвлө. Өнөөдрөөс эхэл.
            </p>
          </div>

          {/* Quiet Editorial Footer */}
          <footer className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
            <span>ЗҮГ · LIFE DESIGN · Design Thinking MMS211</span>
            <button
              type="button"
              onClick={onBackToTop}
              className="inline-flex items-center gap-1.5 text-white/70 hover:text-[#F7F5EF] transition-colors cursor-pointer"
            >
              <span>Эхлэл рүү буцах</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </footer>
        </div>
      </section>
    </div>
  );
}
