import React, { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Flag,
  Layers,
  Rocket,
  Sparkles,
} from 'lucide-react';
import type { Language, RoadmapStage } from '../types/techpath';

interface VisualRoadmapProps {
  stages: RoadmapStage[];
  accentColor: string;
  lang: Language;
  completedTopics?: string[];
  onToggleTopic?: (topic: string) => void;
}

const stageIcons = [Compass, Layers, Rocket, Flag];

export const VisualRoadmap: React.FC<VisualRoadmapProps> = ({
  stages,
  accentColor,
  lang,
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeStage = stages[selectedIdx] || stages[0];

  return (
    <div className="space-y-8">
      {/* Visual Connected-Node Path */}
      <div className="relative py-4 px-2 overflow-x-auto">
        <div className="min-w-[540px] sm:min-w-0 flex items-center justify-between relative">
          {/* Connecting Gradient Line */}
          <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-1 rounded-full bg-slate-800/90 z-0">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width:
                  stages.length > 1
                    ? `${(selectedIdx / (stages.length - 1)) * 100}%`
                    : '100%',
                background: `linear-gradient(90deg, #2563EB, ${accentColor})`,
              }}
            />
          </div>

          {stages.map((stage, idx) => {
            const Icon = stageIcons[idx % stageIcons.length];
            const isActive = idx === selectedIdx;
            const isPassed = idx < selectedIdx;

            return (
              <button
                key={stage.stage}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className="relative z-10 flex flex-col items-center gap-2.5 group focus:outline-none"
              >
                {/* Node Circle */}
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center border-2 transition-all duration-300 ${
                    isActive
                      ? 'scale-110 shadow-xl'
                      : isPassed
                        ? 'bg-[#0D1B30] border-emerald-400/70'
                        : 'bg-[#0D1B30] border-slate-700 hover:border-cyan-400/50'
                  }`}
                  style={
                    isActive
                      ? {
                          backgroundColor: '#071426',
                          borderColor: accentColor,
                          boxShadow: `0 0 24px ${accentColor}55`,
                        }
                      : undefined
                  }
                >
                  <Icon
                    className="w-6 h-6 transition-transform group-hover:scale-110"
                    style={{
                      color: isActive
                        ? accentColor
                        : isPassed
                          ? '#34D399'
                          : '#94A3B8',
                    }}
                  />
                </div>

                {/* Stage Badge & Title */}
                <div className="text-center max-w-[130px]">
                  <span
                    className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-1 ${
                      isActive
                        ? 'bg-cyan-500/20 text-[#22D3EE]'
                        : 'bg-slate-800/80 text-[#94A3B8]'
                    }`}
                  >
                    {idx + 1}. {stage.stage}
                  </span>
                  <p
                    className={`text-xs font-semibold leading-tight line-clamp-2 ${
                      isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8]'
                    }`}
                  >
                    {stage.title[lang]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Node Visual Detail Card */}
      {activeStage && (
        <div
          className="rounded-2xl glass-card p-5 sm:p-6 border transition-all duration-300"
          style={{ borderColor: `${accentColor}44` }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-800/80">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${accentColor}22` }}
              >
                <Sparkles className="w-5 h-5" style={{ color: accentColor }} />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                  {activeStage.stage}
                </span>
                <h3 className="font-display font-bold text-lg text-[#F8FAFC]">
                  {activeStage.title[lang]}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={selectedIdx === 0}
                onClick={() => setSelectedIdx((i) => Math.max(0, i - 1))}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800/80 text-[#94A3B8] hover:text-white disabled:opacity-35"
              >
                {lang === 'en' ? '← Prev' : 'السابق →'}
              </button>
              <button
                type="button"
                disabled={selectedIdx === stages.length - 1}
                onClick={() =>
                  setSelectedIdx((i) => Math.min(stages.length - 1, i + 1))
                }
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#2563EB]/80 text-white hover:bg-[#2563EB] disabled:opacity-35"
              >
                {lang === 'en' ? 'Next →' : '← التالي'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Topics */}
            <div className="rounded-xl bg-[#071426]/70 border border-slate-800/80 p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#22D3EE] mb-2.5">
                {lang === 'en' ? 'Core Topics' : 'المواضيع الأساسية'}
              </h4>
              <ul className="space-y-2">
                {activeStage.topics[lang].map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2 text-sm text-[#F8FAFC]/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Exercises & Outcomes */}
            <div className="space-y-4">
              <div className="rounded-xl bg-[#071426]/70 border border-slate-800/80 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                  {lang === 'en' ? 'Hands-On Practice' : 'تطبيق عملي'}
                </h4>
                <ul className="space-y-1.5 text-sm text-[#94A3B8]">
                  {activeStage.exercises[lang].map((ex) => (
                    <li key={ex}>• {ex}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-[#071426]/70 border border-slate-800/80 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
                  {lang === 'en' ? 'Outcome' : 'النتيجة'}
                </h4>
                <ul className="space-y-1.5 text-sm text-[#94A3B8]">
                  {activeStage.outcomes[lang].map((out) => (
                    <li key={out}>✓ {out}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
