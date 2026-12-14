import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SYSTEM_NODES } from '../data/presentationData';

export function ProblemDefinition() {
  const [selectedNodeId, setSelectedNodeId] = useState(SYSTEM_NODES[1].id);
  const activeNode = SYSTEM_NODES.find((n) => n.id === selectedNodeId) ?? SYSTEM_NODES[0];

  return (
    <div className="relative bg-[#0d0f12]">
      {/* SLIDE 07 — Problem Statement & HMW */}
      <section id="slide-07" className="relative py-24 sm:py-32 px-6 sm:px-10 border-t border-white/10">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6523A]">
            III. Асуудлыг тодорхойлох · 07
          </p>
          <h2
            className="mt-3 font-display font-bold uppercase text-[#F7F5EF]"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)' }}
          >
            Бидний сонгосон асуудал
          </h2>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Core Problem */}
            <div className="bg-[#121417] border border-white/15 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono-tabular uppercase tracking-[0.2em] text-white/55">
                  THE CORE PROBLEM
                </p>
                <p className="mt-5 text-lg sm:text-xl leading-relaxed font-medium text-[#F7F5EF]">
                  18–25 насны оюутан, залуус ирээдүйн зорилгоо тодорхойлсон боловч түүнийгээ хэрэгжүүлэх жижиг алхмуудыг төлөвлөх, тогтмол хэрэгжүүлэх, ахицаа хянах нэгдсэн арга барил дутмаг байгаагаас зорилгоо хойшлуулах эсвэл орхих тохиолдол гарч байна.
                </p>
              </div>
              <div className="mt-8 pt-5 border-t border-white/10 text-xs text-white/50">
                Зорилтот бүлэг: 18–25 насны оюутан, залуус
              </div>
            </div>

            {/* How Might We */}
            <div className="bg-[#171A1E] border border-[#D6523A]/45 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono-tabular uppercase tracking-[0.2em] text-[#D6523A]">
                  How Might We...?
                </p>
                <blockquote
                  className="mt-5 font-display text-2xl sm:text-3xl font-bold leading-snug text-[#F7F5EF]"
                  style={{ textWrap: 'balance' }}
                >
                  “Бид залуусын ирээдүйн зорилгыг өдөр тутмын хэрэгжихүйц үйлдэл болгон хувиргаж, ахиц дэвшлээ хянахад хэрхэн тусалж болох вэ?”
                </blockquote>
              </div>
              <div className="mt-8 pt-5 border-t border-white/10 text-xs text-white/65">
                Шийдлийн чиглэл: Том зорилго → жижиг алхам → хэмжигдэх ахиц
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 08 — System Analysis */}
      <section id="slide-08" className="relative py-24 sm:py-32 px-6 sm:px-10 border-t border-white/10 bg-[#0a0b0c]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6523A]">
                III. Асуудлыг тодорхойлох · 08
              </p>
              <h2
                className="mt-3 font-display font-bold uppercase text-[#F7F5EF]"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)' }}
              >
                Асуудлын системийн шалтгаан
              </h2>
            </div>
          </div>

          {/* Horizontal causal chain on desktop */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-5 gap-3">
            {SYSTEM_NODES.map((node, idx) => {
              const isSelected = node.id === selectedNodeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`text-left p-5 border transition-colors cursor-pointer relative flex flex-col justify-between min-h-[148px] ${
                    isSelected
                      ? 'bg-[#171A1E] border-[#D6523A] text-[#F7F5EF]'
                      : 'bg-[#121417] border-white/10 text-white/75 hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular text-xs text-[#D6523A]">{node.step}</span>
                      {idx < SYSTEM_NODES.length - 1 && (
                        <ArrowRight className="hidden md:block w-3.5 h-3.5 text-white/30" />
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold uppercase text-[#F7F5EF]">
                      {node.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs text-white/60 leading-relaxed">{node.question}</p>
                </button>
              );
            })}
          </div>

          {/* Active causal node explanation */}
          <div className="mt-6 bg-[#121417] border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-mono-tabular text-[#D6523A]">
                Зангилаа {activeNode.step} · {activeNode.question}
              </p>
              <h4 className="mt-1 font-display text-2xl font-bold uppercase text-[#F7F5EF]">
                {activeNode.title}
              </h4>
              <p className="mt-2 text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
                {activeNode.detail}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
