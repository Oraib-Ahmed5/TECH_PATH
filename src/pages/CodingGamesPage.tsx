import React, { useMemo, useState } from 'react';
import {
  ExternalLink,
  Gamepad2,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { codingGames, type CodingGame } from '../data/codingGamesData';

export const CodingGamesPage: React.FC = () => {
  const { lang } = useLanguage();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [difficulty, setDifficulty] = useState<string>('all');
  const [activeEmbed, setActiveEmbed] = useState<CodingGame | null>(null);

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(codingGames.map((g) => g.category)))],
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return codingGames.filter((g) => {
      const matchCat = category === 'all' || g.category === category;
      const matchDiff = difficulty === 'all' || g.difficulty === difficulty;
      const matchSearch =
        !q ||
        g.name.toLowerCase().includes(q) ||
        g.description[lang].toLowerCase().includes(q) ||
        g.skills.some((s) => s.toLowerCase().includes(q));
      return matchCat && matchDiff && matchSearch;
    });
  }, [search, category, difficulty, lang]);

  return (
    <div className="min-h-screen bg-tech-grid py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[#22D3EE] text-xs font-semibold">
            <Gamepad2 className="w-4 h-4" />
            <span>
              {lang === 'en'
                ? 'Coding Games & Challenges'
                : 'مكتبة الألعاب والتحديات البرمجية'}
            </span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F8FAFC]">
            {lang === 'en'
              ? 'Learn IT Through Real Coding Games'
              : 'تعلّم البرمجة والتقنية عبر ألعاب حقيقية'}
          </h1>
          <p className="text-[#94A3B8] max-w-2xl mx-auto text-sm sm:text-base">
            {lang === 'en'
              ? 'Curated, verified coding games from top educational platforms—play directly or launch in a new tab.'
              : 'ألعاب برمجية حقيقية وموثوقة من أفضل المنصات التعليمية، مصنفة حسب التخصص والمستوى.'}
          </p>
        </div>

        {/* Search & Filters */}
        <div className="glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Search games or skills...'
                    : 'ابحث عن لعبة أو مهارة...'
                }
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#071426] border border-slate-700/80 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#22D3EE]"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-[#071426] border border-slate-700/80 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#22D3EE]"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'all'
                    ? lang === 'en'
                      ? 'All Categories'
                      : 'جميع التصنيفات'
                    : cat}
                </option>
              ))}
            </select>

            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-[#071426] border border-slate-700/80 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#22D3EE]"
            >
              <option value="all">
                {lang === 'en' ? 'All Difficulties' : 'جميع المستويات'}
              </option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((game) => (
            <div
              key={game.id}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-500/15 text-[#22D3EE]">
                    {game.category}
                  </span>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                      game.pricing === 'Free'
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-amber-500/15 text-amber-300'
                    }`}
                  >
                    {game.pricing}
                  </span>
                </div>

                <h2 className="font-display font-bold text-xl text-[#F8FAFC]">
                  {game.name}
                </h2>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {game.description[lang]}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {game.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] px-2.5 py-0.5 rounded-md bg-slate-800/90 text-[#F8FAFC]/85 border border-slate-700/70"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <span className="text-xs text-[#94A3B8] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#22D3EE]" />
                  {game.difficulty}
                </span>

                <div className="flex items-center gap-2">
                  {game.embeddable && (
                    <button
                      type="button"
                      onClick={() => setActiveEmbed(game)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white text-xs font-semibold hover:opacity-90"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{lang === 'en' ? 'Play Here' : 'العب هنا'}</span>
                    </button>
                  )}
                  <a
                    href={game.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      game.embeddable
                        ? 'bg-slate-800 text-[#F8FAFC] hover:bg-slate-700'
                        : 'bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] text-white hover:opacity-90'
                    }`}
                  >
                    <span>{lang === 'en' ? 'Play Now' : 'افتح اللعبة'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Embedded Game Modal */}
      {activeEmbed && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveEmbed(null)}
        >
          <div
            className="w-full max-w-5xl h-[82vh] rounded-2xl glass-panel border border-cyan-500/30 overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <span className="font-display font-bold text-base text-[#F8FAFC]">
                  {activeEmbed.name}
                </span>
                <a
                  href={activeEmbed.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#22D3EE] hover:underline inline-flex items-center gap-1"
                >
                  <span>{lang === 'en' ? 'Open in new tab' : 'فتح في تبويب جديد'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <button
                type="button"
                onClick={() => setActiveEmbed(null)}
                aria-label="Close game"
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <iframe
              src={activeEmbed.url}
              title={activeEmbed.name}
              className="flex-1 w-full bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
};
