import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  Briefcase,
  CheckCircle2,
  Code,
  Compass,
  FolderGit2,
  Layers,
  Rocket,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { getSpecializationBySlug, specializations } from '../data/specializations';
import { useLanguage } from '../context/LanguageContext';
import { useLearningJourney } from '../context/LearningJourneyContext';
import { uiTranslations } from '../data/translations';
import { IconMapper } from '../components/IconMapper';
import { CourseCard } from '../components/CourseCard';
import { VisualRoadmap } from '../components/VisualRoadmap';
import { getTutorialsBySlug } from '../data/tutorialsData';

export const SpecializationPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, isRTL } = useLanguage();
  const { completedStages, toggleStageCompleted, setLastVisitedSlug } = useLearningJourney();
  const spec = slug ? getSpecializationBySlug(slug) : undefined;
  const [activeStage, setActiveStage] = useState<number>(0);
  const [showAllStages, setShowAllStages] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setActiveStage(0);
    if (spec) {
      document.title = `${spec.name[lang]} | TECH PATH`;
      setLastVisitedSlug(spec.slug);
    }
  }, [slug, spec, lang, setLastVisitedSlug]);

  if (!spec) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-6">
        <h1 className="font-display font-bold text-3xl text-[#F8FAFC]">
          {lang === 'en' ? 'Specialization Not Found' : 'التخصص غير موجود'}
        </h1>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] text-white font-semibold text-sm"
        >
          <ArrowLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          <span>{uiTranslations.specPage.backHome[lang]}</span>
        </Link>
      </div>
    );
  }

  const relatedSpecs = specializations.filter((s) => spec.relatedSlugs.includes(s.slug));
  const currentRoadmap = spec.roadmap[activeStage] || spec.roadmap[0];

  return (
    <div className="min-h-screen pb-16">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-tech-grid border-b border-slate-800/80">
        <div
          className="pointer-events-none absolute -top-32 start-1/2 -translate-x-1/2 w-[600px] h-[320px] rounded-full opacity-20 blur-3xl"
          style={{ background: `radial-gradient(circle, ${spec.accentColor} 0%, transparent 70%)` }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] hover:text-[#22D3EE] transition-colors mb-8"
          >
            <ArrowLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
            <span>{uiTranslations.specPage.backHome[lang]}</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center border border-white/15 shrink-0"
              style={{ backgroundColor: spec.accentGlow }}
            >
              <IconMapper name={spec.iconName} className="w-8 h-8" style={{ color: spec.accentColor }} />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#F8FAFC]">
                {spec.name[lang]}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#94A3B8] max-w-3xl leading-relaxed">
                {spec.shortDescription[lang]}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        {/* A. INTRODUCTION */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass-card rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="font-display font-bold text-2xl text-[#F8FAFC] flex items-center gap-2.5">
              <Compass className="w-6 h-6 text-[#22D3EE]" />
              <span>{uiTranslations.specPage.overview[lang]}</span>
            </h2>
            <p className="text-[#94A3B8] leading-relaxed">{spec.introduction.overview[lang]}</p>
            <h3 className="font-display font-semibold text-lg text-[#F8FAFC] pt-2">
              {uiTranslations.specPage.importance[lang]}
            </h3>
            <p className="text-[#94A3B8] leading-relaxed">{spec.introduction.importance[lang]}</p>
          </div>

          <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4">
            <h3 className="font-display font-bold text-xl text-[#F8FAFC]">
              {uiTranslations.specPage.applications[lang]}
            </h3>
            <ul className="space-y-3">
              {spec.introduction.applications[lang].map((app, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#94A3B8]">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* B. CAREER OPPORTUNITIES */}
        <section className="space-y-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC] flex items-center gap-2.5">
            <Briefcase className="w-6 h-6 text-[#22D3EE]" />
            <span>{uiTranslations.specPage.careers[lang]}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spec.careers.map((career, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 space-y-2">
                <h3 className="font-display font-bold text-lg text-[#F8FAFC]">{career.title[lang]}</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{career.description[lang]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* C, D, E: SKILLS, LANGUAGES & TOOLS */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* C. Essential Skills */}
          <div className="glass-card rounded-2xl p-6 space-y-5">
            <h2 className="font-display font-bold text-xl text-[#F8FAFC] flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#22D3EE]" />
              <span>{uiTranslations.specPage.skills[lang]}</span>
            </h2>
            {spec.skills.map((group, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#F8FAFC]">{group.category[lang]}</h3>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-[#2563EB]/20 text-blue-300">
                    {group.importance}
                  </span>
                </div>
                <ul className="space-y-1.5">
                  {group.items[lang].map((item, j) => (
                    <li key={j} className="text-xs sm:text-sm text-[#94A3B8] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* D. Programming Languages */}
          <div className="glass-card rounded-2xl p-6 space-y-5">
            <h2 className="font-display font-bold text-xl text-[#F8FAFC] flex items-center gap-2">
              <Code className="w-5 h-5 text-[#22D3EE]" />
              <span>{uiTranslations.specPage.languages[lang]}</span>
            </h2>
            <div className="space-y-4">
              {spec.programmingLanguages.map((pl, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <div className="font-mono font-semibold text-sm text-[#22D3EE]">{pl.name}</div>
                  <p className="text-xs sm:text-sm text-[#94A3B8]">{pl.usage[lang]}</p>
                </div>
              ))}
            </div>
          </div>

          {/* E. Frameworks & Tools */}
          <div className="glass-card rounded-2xl p-6 space-y-5">
            <h2 className="font-display font-bold text-xl text-[#F8FAFC] flex items-center gap-2">
              <Wrench className="w-5 h-5 text-[#22D3EE]" />
              <span>{uiTranslations.specPage.tools[lang]}</span>
            </h2>
            <div className="space-y-4">
              {spec.frameworksAndTools.map((tool, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#F8FAFC]">{tool.name}</span>
                    <span className="text-[11px] text-[#22D3EE]">{tool.category[lang]}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#94A3B8]">{tool.description[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* F. INTERACTIVE LEARNING ROADMAP */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC] flex items-center gap-2.5">
              <Rocket className="w-6 h-6 text-[#22D3EE]" />
              <span>{uiTranslations.specPage.roadmap[lang]}</span>
            </h2>
            <button
              onClick={() => setShowAllStages((prev) => !prev)}
              className="self-start sm:self-auto px-4 py-2 rounded-xl bg-[#0D1B30] border border-slate-700/80 hover:border-[#22D3EE]/60 text-xs font-semibold text-[#22D3EE] transition-colors cursor-pointer"
            >
              {showAllStages
                ? (lang === 'en' ? 'Interactive Step View' : 'عرض تفاعلي مرحلي')
                : (lang === 'en' ? 'View Full Roadmap' : 'عرض الخارطة كاملة')}
            </button>
          </div>

          {/* Visual Connected-Node Roadmap */}
          <VisualRoadmap
            stages={spec.roadmap}
            accentColor={spec.accentColor}
            lang={lang}
          />

          {/* Visual Stepper Timeline */}
          {!showAllStages && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {spec.roadmap.map((stage, idx) => {
                const isActive = activeStage === idx;
                return (
                  <button
                    key={stage.stage}
                    onClick={() => setActiveStage(idx)}
                    className={`relative p-4 rounded-2xl border text-start transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#2563EB]/20 border-[#22D3EE] shadow-lg shadow-cyan-500/10'
                        : 'bg-[#0D1B30]/80 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${
                          isActive ? 'bg-[#22D3EE] text-[#071426]' : 'bg-white/10 text-[#94A3B8]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                        {stage.stage}
                      </span>
                    </div>
                    <div className="font-display font-bold text-sm text-[#F8FAFC] line-clamp-2">
                      {stage.title[lang]}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {(showAllStages ? spec.roadmap : [currentRoadmap]).map((stageItem, sIdx) => {
            if (!stageItem) return null;
            const stageNumber = showAllStages ? sIdx + 1 : activeStage + 1;
            return (
              <div key={stageItem.stage} className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 rounded-lg bg-[#22D3EE]/15 border border-[#22D3EE]/30 font-mono text-xs font-bold text-[#22D3EE]">
                      {lang === 'en' ? `STAGE 0${stageNumber}` : `المرحلة 0${stageNumber}`}
                    </span>
                    <h3 className="font-display font-bold text-xl text-[#F8FAFC]">
                      {stageItem.stage} — {stageItem.title[lang]}
                    </h3>
                  </div>
                  {(() => {
                    const stageKey = `${spec.slug}-${stageItem.stage}`;
                    const stageDone = completedStages.includes(stageKey);
                    return (
                      <button
                        onClick={() => toggleStageCompleted(stageKey)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          stageDone
                            ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                            : 'bg-[#0D1B30] border-slate-700 text-[#94A3B8] hover:text-[#F8FAFC]'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>
                          {stageDone
                            ? (lang === 'en' ? 'Stage Completed' : 'مرحلة مكتملة')
                            : (lang === 'en' ? 'Mark Stage Complete' : 'تحديد المرحلة كمكتملة')}
                        </span>
                      </button>
                    );
                  })()}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2.5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                      {uiTranslations.specPage.topics[lang]}
                    </h4>
                    <ul className="space-y-1.5 text-sm text-[#94A3B8]">
                      {stageItem.topics[lang].map((t, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] mt-2 shrink-0" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2.5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                      {uiTranslations.specPage.resources[lang]}
                    </h4>
                    <ul className="space-y-1.5 text-sm text-[#94A3B8]">
                      {stageItem.resources[lang].map((r, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2.5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                      {uiTranslations.specPage.exercises[lang]}
                    </h4>
                    <ul className="space-y-1.5 text-sm text-[#94A3B8]">
                      {stageItem.exercises[lang].map((e, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                          <span>{e}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-2.5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                      {uiTranslations.specPage.outcomes[lang]}
                    </h4>
                    <ul className="space-y-1.5 text-sm text-[#94A3B8]">
                      {stageItem.outcomes[lang].map((o, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* VIDEO TUTORIALS FOR THIS FIELD */}
        {(() => {
          const videos = getTutorialsBySlug(spec.slug);
          if (videos.length === 0) return null;
          return (
            <section className="space-y-6">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC]">
                {lang === 'en' ? 'Video Tutorials' : 'شروحات الفيديو'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {videos.map((vid) => (
                  <div
                    key={vid.id}
                    className="glass-card rounded-2xl overflow-hidden flex flex-col"
                  >
                    <div className="aspect-video bg-black">
                      <iframe
                        src={`https://www.youtube.com/embed/${vid.youtubeId}`}
                        title={vid.title[lang]}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <div className="flex items-center justify-between text-xs text-[#22D3EE] font-semibold">
                        <span>{vid.level}</span>
                        <span>{vid.duration}</span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#F8FAFC]">
                        {vid.title[lang]}
                      </h3>
                      <p className="text-sm text-[#94A3B8]">
                        {vid.description[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })()}

        {/* G. FREE LEARNING RESOURCES */}
        <section className="space-y-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC]">
            {uiTranslations.specPage.courses[lang]}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {spec.courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>

        {/* H. CERTIFICATES & DIGITAL BADGES */}
        <section className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="font-display font-bold text-2xl text-[#F8FAFC] flex items-center gap-2.5">
              <Award className="w-6 h-6 text-[#22D3EE]" />
              <span>{uiTranslations.specPage.certifications[lang]}</span>
            </h2>
            <p className="text-sm text-[#94A3B8]">{spec.certificationsGuide.summary[lang]}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
              <h3 className="font-semibold text-sm text-emerald-300">
                {uiTranslations.specPage.freeCerts[lang]}
              </h3>
              <ul className="space-y-1 text-xs sm:text-sm text-[#94A3B8]">
                {spec.certificationsGuide.freeCertificates[lang].map((c, i) => (
                  <li key={i}>• {c}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 space-y-2">
              <h3 className="font-semibold text-sm text-cyan-300">
                {uiTranslations.specPage.digitalBadges[lang]}
              </h3>
              <ul className="space-y-1 text-xs sm:text-sm text-[#94A3B8]">
                {spec.certificationsGuide.digitalBadges[lang].map((b, i) => (
                  <li key={i}>• {b}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
              <h3 className="font-semibold text-sm text-amber-300">
                {uiTranslations.specPage.paidExams[lang]}
              </h3>
              <ul className="space-y-1 text-xs sm:text-sm text-[#94A3B8]">
                {spec.certificationsGuide.paidExams[lang].map((p, i) => (
                  <li key={i}>• {p}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* I. PRACTICAL PROJECTS */}
        <section className="space-y-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC] flex items-center gap-2.5">
            <FolderGit2 className="w-6 h-6 text-[#22D3EE]" />
            <span>{uiTranslations.specPage.projects[lang]}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spec.projects.map((proj, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 space-y-3">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#2563EB]/20 text-blue-300">
                  {proj.level}
                </span>
                <h3 className="font-display font-bold text-lg text-[#F8FAFC]">{proj.title[lang]}</h3>
                <p className="text-sm text-[#94A3B8]">{proj.description[lang]}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {proj.outcomes[lang].map((o, j) => (
                    <span key={j} className="text-[11px] px-2 py-0.5 rounded bg-white/5 text-slate-300">
                      {o}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* J. PROFESSIONAL DEVELOPMENT & K. FUTURE TRENDS */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass-card rounded-2xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">
              {uiTranslations.specPage.profDev[lang]}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <h3 className="font-semibold text-sm text-[#22D3EE]">{uiTranslations.specPage.github[lang]}</h3>
                <p className="text-xs sm:text-sm text-[#94A3B8]">{spec.professionalDev.github[lang]}</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <h3 className="font-semibold text-sm text-[#22D3EE]">{uiTranslations.specPage.linkedin[lang]}</h3>
                <p className="text-xs sm:text-sm text-[#94A3B8]">{spec.professionalDev.linkedin[lang]}</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <h3 className="font-semibold text-sm text-[#22D3EE]">{uiTranslations.specPage.portfolio[lang]}</h3>
                <p className="text-xs sm:text-sm text-[#94A3B8]">{spec.professionalDev.portfolio[lang]}</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <h3 className="font-semibold text-sm text-[#22D3EE]">{uiTranslations.specPage.internship[lang]}</h3>
                <p className="text-xs sm:text-sm text-[#94A3B8]">{spec.professionalDev.internshipPrep[lang]}</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="font-display font-bold text-xl text-[#F8FAFC] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#22D3EE]" />
              <span>{uiTranslations.specPage.trends[lang]}</span>
            </h2>
            <ul className="space-y-3">
              {spec.futureTrends[lang].map((trend, i) => (
                <li key={i} className="text-sm text-[#94A3B8] flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] mt-2 shrink-0" />
                  <span>{trend}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* RELATED SPECIALIZATIONS */}
        <section className="space-y-5">
          <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">
            {uiTranslations.specPage.related[lang]}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedSpecs.map((rel) => (
              <Link
                key={rel.id}
                to={`/${rel.slug}`}
                className="glass-card rounded-2xl p-5 flex items-center gap-4 group"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: rel.accentGlow }}
                >
                  <IconMapper name={rel.iconName} className="w-5 h-5" style={{ color: rel.accentColor }} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors">
                    {rel.name[lang]}
                  </h3>
                  <p className="text-xs text-[#94A3B8] line-clamp-1">{rel.shortDescription[lang]}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
