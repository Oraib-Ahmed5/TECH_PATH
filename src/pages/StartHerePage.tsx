import React, { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Gift,
  Laptop,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { specializations } from '../data/specializations';

export const StartHerePage: React.FC = () => {
  const { lang } = useLanguage();
  const [selectedSlug, setSelectedSlug] = useState(specializations[0]?.slug || 'web-development');
  const [dailyHours, setDailyHours] = useState<'30m' | '1h' | '2h'>('1h');
  const [generatedPlan, setGeneratedPlan] = useState<
    { week: string; focus: string; task: string }[] | null
  >(null);

  const selectedSpec = specializations.find((s) => s.slug === selectedSlug) || specializations[0];

  const handleGeneratePlan = () => {
    const paceNote =
      dailyHours === '30m'
        ? lang === 'en'
          ? '30 mins/day'
          : '30 دقيقة يومياً'
        : dailyHours === '1h'
          ? lang === 'en'
            ? '1 hour/day'
            : 'ساعة يومياً'
          : lang === 'en'
            ? '2 hours/day'
            : 'ساعتان يومياً';

    const r0 = selectedSpec.roadmap[0];
    const r1 = selectedSpec.roadmap[1] || r0;
    const r2 = selectedSpec.roadmap[2] || r1;

    setGeneratedPlan([
      {
        week: lang === 'en' ? `Week 1 (${paceNote})` : `الأسبوع 1 (${paceNote})`,
        focus: r0?.title[lang] || selectedSpec.name[lang],
        task: r0?.topics[lang].slice(0, 2).join(' + ') || selectedSpec.keySkills[lang][0],
      },
      {
        week: lang === 'en' ? `Week 2 (${paceNote})` : `الأسبوع 2 (${paceNote})`,
        focus: lang === 'en' ? 'Hands-On Practice' : 'التطبيق العملي',
        task: r0?.exercises[lang][0] || selectedSpec.projects[0]?.title[lang] || '',
      },
      {
        week: lang === 'en' ? `Week 3 (${paceNote})` : `الأسبوع 3 (${paceNote})`,
        focus: r1?.title[lang] || selectedSpec.name[lang],
        task: r1?.topics[lang].slice(0, 2).join(' + ') || selectedSpec.keySkills[lang][1],
      },
      {
        week: lang === 'en' ? `Week 4 (${paceNote})` : `الأسبوع 4 (${paceNote})`,
        focus: r2?.title[lang] || (lang === 'en' ? 'Mini Project' : 'مشروع تطبيقي'),
        task: selectedSpec.projects[0]?.title[lang] || r2?.exercises[lang][0] || '',
      },
    ]);
  };

  const thirtyDayPlan = [
    {
      week: { en: 'Week 1: Digital & Logic Foundations', ar: 'الأسبوع 1: الأساسيات والمنطق البرمجي' },
      items: {
        en: ['Understand how the internet & computers work', 'Install VS Code & create a GitHub account', 'Learn basic problem-solving logic'],
        ar: ['فهم كيف يعمل الإنترنت والحاسوب', 'تثبيت VS Code وإنشاء حساب GitHub', 'تعلّم أساسيات التفكير المنطقي'],
      },
    },
    {
      week: { en: 'Week 2: Pick Your First Skill', ar: 'الأسبوع 2: اختيار مهارتك الأولى' },
      items: {
        en: ['Take the TECH PATH Career Quiz', 'Start HTML/CSS or Python basics', 'Practice 30–60 minutes daily'],
        ar: ['حل اختبار اكتشاف المسار', 'ابدأ بأساسيات HTML/CSS أو Python', 'تدرّب 30–60 دقيقة يومياً'],
      },
    },
    {
      week: { en: 'Week 3: Build Your First Mini Project', ar: 'الأسبوع 3: بناء مشروعك الأول' },
      items: {
        en: ['Build a simple portfolio, calculator, or script', 'Save your code with Git commits', 'Watch 1–2 field video tutorials'],
        ar: ['ابنِ موقعاً شخصياً بسيطاً أو آلة حاسبة', 'احفظ كودك باستخدام Git', 'شاهد 1–2 فيديو تعليمي لتخصصك'],
      },
    },
    {
      week: { en: 'Week 4: Share & Earn Your First Badge', ar: 'الأسبوع 4: النشر وأول شهادة' },
      items: {
        en: ['Publish your project on GitHub Pages or Netlify', 'Complete a free beginner certificate', 'Create your Tech CV'],
        ar: ['انشر مشروعك على GitHub Pages أو Netlify', 'أنهِ دورة مجانية بشهادة', 'أنشئ سيرتك الذاتية التقنية'],
      },
    },
  ];

  const studentTools = [
    { name: 'GitHub Student Developer Pack', desc: { en: 'Free Pro tools, domains, and cloud credits for students.', ar: 'أدوات احترافية ونطاقات ورصيد سحابي مجاني للطلاب.' } },
    { name: 'VS Code', desc: { en: 'Free, lightweight, industry-standard code editor.', ar: 'محرر أكواد مجاني وخفيف ومعتمد عالمياً.' } },
    { name: 'Figma Education', desc: { en: 'Free professional UI/UX design plan for students.', ar: 'خطة تصميم UI/UX مجانية بالكامل للطلاب.' } },
    { name: 'Google Colab', desc: { en: 'Run Python & AI notebooks in the cloud for free.', ar: 'تشغيل بايثون والذكاء الاصطناعي سحابياً مجاناً.' } },
  ];

  return (
    <div className="min-h-screen bg-tech-grid py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[#22D3EE] text-xs font-semibold">
            <Compass className="w-4 h-4" />
            <span>{lang === 'en' ? 'Beginner Starter Guide' : 'دليل البداية للطلاب الجدد'}</span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F8FAFC]">
            {lang === 'en' ? 'Where Should I Start?' : 'من أين أبدأ؟'}
          </h1>
          <p className="text-[#94A3B8] max-w-2xl mx-auto text-sm sm:text-base">
            {lang === 'en'
              ? 'A 30-day zero-experience plan, laptop buying guide, free student tools, and an AI plan generator for any field.'
              : 'خطة 30 يوماً بدون خبرة سابقة، نصائح اختيار اللابتوب، أدوات مجانية للطلاب، ومولّد خطة ذكي لأي تخصص.'}
          </p>
        </div>

        {/* AI Custom Plan Generator */}
        <section className="glass-card rounded-2xl p-6 sm:p-8 space-y-6 border border-cyan-500/30">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#22D3EE] flex items-center justify-center">
              <Wand2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-[#F8FAFC]">
                {lang === 'en' ? 'AI Custom Learning Plan Generator' : 'مولّد خطة التعلم الذكي'}
              </h2>
              <p className="text-xs text-[#94A3B8]">
                {lang === 'en'
                  ? 'Pick any IT field and your daily study time to generate a tailored 4-week plan.'
                  : 'اختر أي مجال تقني ووقتك اليومي لنولّد لك خطة مخصصة من 4 أسابيع.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <select
              value={selectedSlug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-[#071426] border border-slate-700 text-sm text-[#F8FAFC]"
            >
              {specializations.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name[lang]}
                </option>
              ))}
            </select>

            <select
              value={dailyHours}
              onChange={(e) => setDailyHours(e.target.value as '30m' | '1h' | '2h')}
              className="px-4 py-2.5 rounded-xl bg-[#071426] border border-slate-700 text-sm text-[#F8FAFC]"
            >
              <option value="30m">{lang === 'en' ? '30 mins / day' : '30 دقيقة يومياً'}</option>
              <option value="1h">{lang === 'en' ? '1 hour / day' : 'ساعة يومياً'}</option>
              <option value="2h">{lang === 'en' ? '2 hours / day' : 'ساعتان يومياً'}</option>
            </select>

            <button
              type="button"
              onClick={handleGeneratePlan}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white text-sm font-semibold hover:opacity-90"
            >
              <Sparkles className="w-4 h-4" />
              <span>{lang === 'en' ? 'Generate My Plan' : 'أنشئ خطتي'}</span>
            </button>
          </div>

          {generatedPlan && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {generatedPlan.map((step) => (
                <div
                  key={step.week}
                  className="rounded-xl bg-[#071426]/80 border border-slate-800 p-4 space-y-1.5"
                >
                  <span className="text-xs font-bold text-[#22D3EE]">{step.week}</span>
                  <h3 className="font-display font-bold text-sm text-[#F8FAFC]">{step.focus}</h3>
                  <p className="text-xs text-[#94A3B8]">{step.task}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 30-Day Plan */}
        <section className="space-y-5">
          <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">
            {lang === 'en' ? '30-Day Zero-Experience Roadmap' : 'خطة 30 يوماً للمبتدئ تماماً'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {thirtyDayPlan.map((w) => (
              <div key={w.week.en} className="glass-card rounded-2xl p-5 space-y-3">
                <h3 className="font-display font-bold text-base text-[#22D3EE]">
                  {w.week[lang]}
                </h3>
                <ul className="space-y-2">
                  {w.items[lang].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#F8FAFC]/90">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Laptop Guide & Free Student Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <Laptop className="w-5 h-5 text-[#22D3EE]" />
              <h2 className="font-display font-bold text-xl text-[#F8FAFC]">
                {lang === 'en' ? 'Laptop Buying Guide' : 'نصائح اختيار اللابتوب'}
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-[#94A3B8]">
              <li>• <strong className="text-[#F8FAFC]">RAM:</strong> {lang === 'en' ? '16 GB recommended (8 GB minimum for web/study).' : 'يفضل 16GB RAM (الحد الأدنى 8GB للويب والدراسة).'}</li>
              <li>• <strong className="text-[#F8FAFC]">CPU:</strong> {lang === 'en' ? 'Intel Core i5 / AMD Ryzen 5 or Apple M-series.' : 'معالج Core i5 / Ryzen 5 أو Apple M1 فأحدث.'}</li>
              <li>• <strong className="text-[#F8FAFC]">Storage:</strong> {lang === 'en' ? '512 GB SSD for fast builds and tools.' : 'قرص 512GB SSD لسرعة التشغيل والأدوات.'}</li>
              <li>• <strong className="text-[#F8FAFC]">AI / Games:</strong> {lang === 'en' ? 'Dedicated GPU (RTX) helps for 3D/ML, or use free cloud GPUs (Colab).' : 'كرت شاشة منفصل للألعاب والذكاء الاصطناعي، أو استخدام Google Colab مجاناً.'}</li>
            </ul>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <Gift className="w-5 h-5 text-emerald-400" />
              <h2 className="font-display font-bold text-xl text-[#F8FAFC]">
                {lang === 'en' ? 'Free Tools for Students' : 'أدوات مجانية للطلاب'}
              </h2>
            </div>
            <div className="space-y-3">
              {studentTools.map((t) => (
                <div key={t.name} className="rounded-xl bg-[#071426]/70 border border-slate-800 p-3">
                  <p className="font-semibold text-sm text-[#F8FAFC]">{t.name}</p>
                  <p className="text-xs text-[#94A3B8]">{t.desc[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
