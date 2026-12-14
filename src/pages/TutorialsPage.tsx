import React, { useState } from 'react';
import { Clock, Play, Video, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface VideoTutorial {
  id: string;
  title: { en: string; ar: string };
  field: { en: string; ar: string };
  category: string;
  duration: string;
  level: 'Beginner' | 'Intermediate';
  youtubeId: string;
  description: { en: string; ar: string };
}

const tutorials: VideoTutorial[] = [
  {
    id: 'vid-web',
    title: {
      en: 'HTML & CSS Full Course for Beginners',
      ar: 'دورة HTML و CSS كاملة للمبتدئين',
    },
    field: { en: 'Web Development', ar: 'تطوير الويب' },
    category: 'web',
    duration: '2:00:00',
    level: 'Beginner',
    youtubeId: 'G3e-cpL7ofc',
    description: {
      en: 'Learn how to build modern, responsive websites from scratch with HTML5 and CSS3.',
      ar: 'تعلّم بناء مواقع ويب حديثة ومتجاوبة من الصفر باستخدام HTML5 و CSS3.',
    },
  },
  {
    id: 'vid-git',
    title: {
      en: 'Git and GitHub for Beginners – Crash Course',
      ar: 'دورة Git و GitHub للمبتدئين',
    },
    field: { en: 'Git & GitHub', ar: 'Git و GitHub' },
    category: 'git',
    duration: '1:08:00',
    level: 'Beginner',
    youtubeId: 'RGOj5yH7evk',
    description: {
      en: 'Master commits, branches, pull requests, and collaborating on GitHub.',
      ar: 'أتقن الحفظ والفروع وطلبات السحب والتعاون عبر GitHub.',
    },
  },
  {
    id: 'vid-ai',
    title: {
      en: 'Intro to Large Language Models (LLMs)',
      ar: 'مقدمة في النماذج اللغوية الكبيرة (LLMs)',
    },
    field: { en: 'AI & AI Models', ar: 'الذكاء الاصطناعي والنماذج' },
    category: 'ai',
    duration: '59:00',
    level: 'Beginner',
    youtubeId: 'zjkBMFhNj_g',
    description: {
      en: 'A clear, visual explanation of how modern AI models like ChatGPT and Gemini work.',
      ar: 'شرح بصري واضح لكيفية عمل نماذج الذكاء الاصطناعي الحديثة.',
    },
  },
  {
    id: 'vid-cyber',
    title: {
      en: 'Cybersecurity Full Course for Beginners',
      ar: 'دورة الأمن السيبراني للمبتدئين',
    },
    field: { en: 'Cybersecurity', ar: 'الأمن السيبراني' },
    category: 'cyber',
    duration: '1:30:00',
    level: 'Beginner',
    youtubeId: 'U_P23SqJaDc',
    description: {
      en: 'Understand network security, threats, ethical hacking basics, and defense.',
      ar: 'افهم أمن الشبكات والتهديدات وأساسيات الاختبار الأخلاقي والحماية.',
    },
  },
  {
    id: 'vid-sql',
    title: {
      en: 'SQL Tutorial – Full Database Course',
      ar: 'دورة SQL وقواعد البيانات كاملة',
    },
    field: { en: 'SQL & Databases', ar: 'قواعد البيانات SQL' },
    category: 'data',
    duration: '4:20:00',
    level: 'Beginner',
    youtubeId: 'HXV3zeQKqGY',
    description: {
      en: 'Learn relational database design, SELECT queries, JOINs, and aggregation.',
      ar: 'تعلّم تصميم قواعد البيانات العلائقية واستعلامات SELECT و JOIN.',
    },
  },
  {
    id: 'vid-uiux',
    title: {
      en: 'Figma UI/UX Design Tutorial',
      ar: 'دورة تصميم واجهات UI/UX بـ Figma',
    },
    field: { en: 'UI/UX Design', ar: 'تصميم UI/UX' },
    category: 'design',
    duration: '45:00',
    level: 'Beginner',
    youtubeId: 'FTFaQWZBqQ8',
    description: {
      en: 'Design wireframes, components, and interactive prototypes in Figma.',
      ar: 'صمّم النماذج الأولية والمكونات التفاعلية باستخدام Figma.',
    },
  },
];

export const TutorialsPage: React.FC = () => {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [activeVideo, setActiveVideo] = useState<VideoTutorial | null>(null);

  const categories = [
    { id: 'all', label: { en: 'All Videos', ar: 'الكل' } },
    { id: 'web', label: { en: 'Web', ar: 'الويب' } },
    { id: 'ai', label: { en: 'AI & Models', ar: 'الذكاء الاصطناعي' } },
    { id: 'cyber', label: { en: 'Cybersecurity', ar: 'الأمن السيبراني' } },
    { id: 'git', label: { en: 'Git & GitHub', ar: 'Git و GitHub' } },
    { id: 'data', label: { en: 'SQL', ar: 'قواعد البيانات' } },
    { id: 'design', label: { en: 'UI/UX', ar: 'التصميم' } },
  ];

  const filtered =
    filter === 'all'
      ? tutorials
      : tutorials.filter((t) => t.category === filter);

  return (
    <div className="min-h-screen bg-tech-grid py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[#22D3EE] text-xs font-semibold">
            <Video className="w-4 h-4" />
            <span>
              {lang === 'en' ? 'Curated Video Library' : 'مكتبة الفيديوهات التعليمية'}
            </span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F8FAFC]">
            {lang === 'en' ? 'Video Tutorials' : 'شروحات الفيديو'}
          </h1>
          <p className="text-[#94A3B8] max-w-2xl mx-auto text-sm sm:text-base">
            {lang === 'en'
              ? 'Watch hand-picked video tutorials across IT fields directly inside TECH PATH.'
              : 'شاهد شروحات فيديو مختارة بعناية لمختلف التخصصات التقنية مباشرة داخل الموقع.'}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                filter === cat.id
                  ? 'bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] border-transparent text-white'
                  : 'bg-[#0D1B30]/80 border-slate-800 text-[#94A3B8] hover:text-white'
              }`}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((vid) => (
            <div
              key={vid.id}
              className="glass-card rounded-2xl overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(vid)}
                className="relative aspect-video bg-[#050F1D] group overflow-hidden text-start"
              >
                <img
                  src={`https://img.youtube.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                  alt={vid.title[lang]}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#2563EB]/90 group-hover:bg-[#22D3EE] text-white flex items-center justify-center shadow-xl transition-colors">
                    <Play className="w-6 h-6 ml-0.5" />
                  </div>
                </div>
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/75 text-[11px] font-mono text-white flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#22D3EE]" />
                  {vid.duration}
                </span>
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#22D3EE] font-semibold">
                      {vid.field[lang]}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[#94A3B8]">
                      {vid.level}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-[#F8FAFC] leading-snug">
                    {vid.title[lang]}
                  </h3>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    {vid.description[lang]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className="w-full py-2 rounded-xl bg-slate-800/90 hover:bg-[#2563EB] text-xs font-semibold text-white transition-colors"
                >
                  {lang === 'en' ? 'Watch Tutorial' : 'مشاهدة الشرح'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-4xl rounded-2xl glass-panel border border-cyan-500/30 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
              <h3 className="font-display font-bold text-sm sm:text-base text-[#F8FAFC] truncate">
                {activeVideo.title[lang]}
              </h3>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={activeVideo.title[lang]}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
