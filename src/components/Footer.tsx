import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, QrCode } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations';
import { specializations } from '../data/specializations';

export const Footer: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <footer className="border-t border-slate-800/80 bg-[#050F1D] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#22D3EE] flex items-center justify-center">
                <Compass className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-[#F8FAFC]">
                {uiTranslations.brand.name}
              </span>
            </div>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              {uiTranslations.brand.tagline[lang]}
            </p>
            <p className="text-xs text-[#94A3B8]/80 leading-relaxed">
              {uiTranslations.footer.note[lang]}
            </p>
          </div>

          {/* Specializations Links */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-[#F8FAFC] mb-4">
              {uiTranslations.fieldsSection.title[lang]}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
              {specializations.map((spec) => (
                <Link
                  key={spec.id}
                  to={`/${spec.slug}`}
                  className="text-sm text-[#94A3B8] hover:text-[#22D3EE] transition-colors py-0.5 truncate"
                >
                  {spec.name[lang]}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800/80 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>{uiTranslations.footer.rights[lang]}</p>
          <p className="text-[#F8FAFC]/90 font-medium">Prepared by Oraib Al-Musaideen</p>
          <p>© {new Date().getFullYear()} TECH PATH</p>
        </div>
      </div>
    </footer>
  );
};
