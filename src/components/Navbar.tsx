import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Compass, Languages, Menu, QrCode, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations';

export const Navbar: React.FC = () => {
  const { lang, toggleLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchorClick = (hash: string) => {
    setMobileOpen(false);
    setToolsOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: uiTranslations.nav.home[lang], action: () => { setMobileOpen(false); navigate('/'); } },
    { label: uiTranslations.nav.fields[lang], action: () => handleAnchorClick('fields') },
    { label: lang === 'en' ? 'Tutorials' : 'فيديوهات', action: () => { setMobileOpen(false); navigate('/tutorials'); } },
    { label: uiTranslations.nav.resources[lang], action: () => handleAnchorClick('resources') },
  ];

  const toolLinks = [
    { to: '/start-here', label: { en: 'Start Here (30-Day Guide)', ar: 'من أين أبدأ؟ (خطة 30 يوماً)' } },
    { to: '/cv-builder', label: { en: 'Tech CV Builder', ar: 'مولّد السيرة الذاتية' } },
    { to: '/certifications', label: { en: 'Certifications & Courses', ar: 'الشهادات والدورات' } },
    { to: '/tutorials', label: { en: 'Video Tutorials', ar: 'شروحات الفيديو' } },
    { to: '/quiz', label: { en: 'Career Discovery Quiz', ar: 'اختبار اكتشاف المسار' } },
    { to: '/journey', label: { en: 'My Learning Journey', ar: 'رحلتي التعليمية' } },
    { to: '/compare', label: { en: 'Compare Fields', ar: 'مقارنة التخصصات' } },
    { to: '/dictionary', label: { en: 'Tech Dictionary', ar: 'القاموس التقني' } },
    { to: '/challenges', label: { en: 'Weekly Challenges', ar: 'التحديات الأسبوعية' } },
    { to: '/projects', label: { en: 'Project Gallery', ar: 'معرض المشاريع' } },
    { to: '/career-center', label: { en: 'Career & University Hub', ar: 'مركز التطوير المهني' } },
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => { setMobileOpen(false); setToolsOpen(false); }}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#22D3EE] flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-tight text-[#F8FAFC] leading-none">
                {uiTranslations.brand.name}
              </span>
              <span className="text-[10px] text-[#22D3EE] font-medium tracking-wider uppercase mt-0.5">
                {lang === 'en' ? 'Explore • Learn • Certify' : 'استكشف • تعلّم • تميّز'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}

            <Link
              to="/journey"
              className="px-3 py-2 rounded-lg text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5 transition-colors"
            >
              {lang === 'en' ? 'My Journey' : 'رحلتي'}
            </Link>

            <Link
              to="/quiz"
              className="px-3 py-2 rounded-lg text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5 transition-colors"
            >
              {lang === 'en' ? 'Career Quiz' : 'اختبار المسار'}
            </Link>

            {/* Student Tools Dropdown */}
            <div className="relative">
              <button
                onClick={() => setToolsOpen((prev) => !prev)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span>{lang === 'en' ? 'Student Hub' : 'أدوات الطالب'}</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {toolsOpen && (
                <div
                  onMouseLeave={() => setToolsOpen(false)}
                  className="absolute top-full end-0 mt-2 w-60 rounded-2xl bg-[#0D1B30] border border-slate-700/80 shadow-2xl p-2 space-y-1 z-50"
                >
                  {toolLinks.map((tl) => (
                    <Link
                      key={tl.to}
                      to={tl.to}
                      onClick={() => setToolsOpen(false)}
                      className="block px-3 py-2 rounded-xl text-sm text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5 transition-colors"
                    >
                      {tl.label[lang]}
                    </Link>
                  ))}
                </div>
              )}
            </div>

          </nav>

          {/* Language Switcher & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleLang}
              aria-label="Switch Language"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700/80 bg-[#0D1B30] hover:border-[#22D3EE]/60 text-sm font-medium text-[#F8FAFC] transition-colors cursor-pointer"
            >
              <Languages className="w-4 h-4 text-[#22D3EE]" />
              <span>{lang === 'en' ? 'العربية' : 'English'}</span>
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-800/80 bg-[#071426]/95 backdrop-blur-xl px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
          {navLinks.map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5 transition-colors block cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 pb-1 px-3 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            {lang === 'en' ? 'Student Hub' : 'أدوات الطالب'}
          </div>
          {toolLinks.map((tl) => (
            <Link
              key={tl.to}
              to={tl.to}
              onClick={() => setMobileOpen(false)}
              className="w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5 transition-colors block"
            >
              {tl.label[lang]}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};
