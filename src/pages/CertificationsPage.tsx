import React, { useMemo, useState } from 'react';
import { Award, Clock, ExternalLink, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { certificationsList } from '../data/certificationsData';

export const CertificationsPage: React.FC = () => {
  const { lang } = useLanguage();
  const [search, setSearch] = useState('');
  const [field, setField] = useState('all');
  const [pricing, setPricing] = useState('all');

  const fields = useMemo(
    () => ['all', ...Array.from(new Set(certificationsList.map((c) => c.field)))],
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return certificationsList.filter((c) => {
      const matchField = field === 'all' || c.field === field;
      const matchPricing = pricing === 'all' || c.pricingModel === pricing;
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.provider.toLowerCase().includes(q) ||
        c.description[lang].toLowerCase().includes(q);
      return matchField && matchPricing && matchSearch;
    });
  }, [search, field, pricing, lang]);

  return (
    <div className="min-h-screen bg-tech-grid py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[#22D3EE] text-xs font-semibold">
            <Award className="w-4 h-4" />
            <span>
              {lang === 'en'
                ? 'Certifications & Learning Opportunities'
                : 'مكتبة الشهادات والفرص التعليمية'}
            </span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F8FAFC]">
            {lang === 'en'
              ? 'Free Courses & Recognized Certifications'
              : 'دورات مجانية وشهادات تقنية معترف بها'}
          </h1>
          <p className="text-[#94A3B8] max-w-2xl mx-auto text-sm sm:text-base">
            {lang === 'en'
              ? 'Verified courses and certifications with transparent pricing—clearly showing free vs. paid certificates.'
              : 'دورات وشهادات موثوقة مع توضيح شفاف لما هو مجاني بالكامل وما يتطلب رسوماً للشهادة.'}
          </p>
        </div>

        {/* Search & Filters */}
        <div className="glass-panel rounded-2xl p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'Search courses or providers...'
                  : 'ابحث عن دورة أو منصة...'
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#071426] border border-slate-700/80 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#22D3EE]"
            />
          </div>

          <select
            value={field}
            onChange={(e) => setField(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-[#071426] border border-slate-700/80 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#22D3EE]"
          >
            {fields.map((f) => (
              <option key={f} value={f}>
                {f === 'all' ? (lang === 'en' ? 'All IT Fields' : 'جميع التخصصات') : f}
              </option>
            ))}
          </select>

          <select
            value={pricing}
            onChange={(e) => setPricing(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-[#071426] border border-slate-700/80 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#22D3EE]"
          >
            <option value="all">
              {lang === 'en' ? 'All Pricing Models' : 'جميع أنواع الشهادات'}
            </option>
            <option value="Free Course + Free Certificate">
              Free Course + Free Certificate
            </option>
            <option value="Free Course + Paid Certificate">
              Free Course + Paid Certificate
            </option>
            <option value="Free Audit + Paid Certificate">
              Free Audit + Paid Certificate
            </option>
            <option value="Paid Course + Certificate">
              Paid Course + Certificate
            </option>
          </select>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((cert) => {
            const isFullyFree =
              cert.pricingModel === 'Free Course + Free Certificate';
            return (
              <div
                key={cert.id}
                className="glass-card rounded-2xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#22D3EE]">
                      {cert.provider}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-[#94A3B8]">
                      {cert.difficulty}
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-lg text-[#F8FAFC] leading-snug">
                    {cert.name}
                  </h2>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {cert.description[lang]}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-800/80">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span
                      className={`px-2.5 py-1 rounded-full font-semibold ${
                        isFullyFree
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : 'bg-amber-500/15 text-amber-300'
                      }`}
                    >
                      {cert.pricingModel}
                    </span>
                    {cert.duration && (
                      <span className="text-[#94A3B8] inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#22D3EE]" />
                        {cert.duration}
                      </span>
                    )}
                  </div>

                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] text-white text-xs font-semibold hover:opacity-90"
                  >
                    <span>{lang === 'en' ? 'Start Learning' : 'ابدأ التعلم'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
