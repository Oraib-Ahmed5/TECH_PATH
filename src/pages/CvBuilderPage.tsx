import React, { useState } from 'react';
import { FileText, Printer } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const CvBuilderPage: React.FC = () => {
  const { lang } = useLanguage();
  const [name, setName] = useState('Oraib Al-Musaideen');
  const [role, setRole] = useState('Junior Full-Stack Developer');
  const [email, setEmail] = useState('oraib@example.com');
  const [github, setGithub] = useState('github.com/oraib');
  const [summary, setSummary] = useState(
    'Passionate IT student building modern web applications, exploring AI tools, and solving real-world problems.'
  );
  const [skills, setSkills] = useState('HTML, CSS, TypeScript, React, Git & GitHub, SQL');
  const [projects, setProjects] = useState(
    'TECH PATH Educational Hub – Interactive IT fields guide with QR codes & roadmaps.'
  );
  const [education, setEducation] = useState('B.Sc. in Computer Science / IT');

  return (
    <div className="min-h-screen bg-tech-grid py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-3 print:hidden">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[#22D3EE] text-xs font-semibold">
            <FileText className="w-4 h-4" />
            <span>{lang === 'en' ? 'Tech CV Builder' : 'مولّد السيرة الذاتية التقنية'}</span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F8FAFC]">
            {lang === 'en' ? 'Build Your Tech CV' : 'أنشئ سيرتك الذاتية التقنية'}
          </h1>
          <p className="text-[#94A3B8] max-w-xl mx-auto text-sm">
            {lang === 'en'
              ? 'Fill in your details and click Print / Save PDF to export a clean, ATS-friendly resume.'
              : 'أدخل بياناتك واضغط طباعة / حفظ PDF للحصول على سيرة ذاتية احترافية.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-6 space-y-4 print:hidden">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={lang === 'en' ? 'Full Name' : 'الاسم الكامل'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#071426] border border-slate-700 text-sm text-[#F8FAFC]"
            />
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder={lang === 'en' ? 'Target Role' : 'المسمى الوظيفي'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#071426] border border-slate-700 text-sm text-[#F8FAFC]"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#071426] border border-slate-700 text-sm text-[#F8FAFC]"
              />
              <input
                type="text"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                placeholder="GitHub / LinkedIn"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#071426] border border-slate-700 text-sm text-[#F8FAFC]"
              />
            </div>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder={lang === 'en' ? 'Professional Summary' : 'نبذة تعريفية'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#071426] border border-slate-700 text-sm text-[#F8FAFC]"
            />
            <input
              type="text"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder={lang === 'en' ? 'Skills (comma separated)' : 'المهارات'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#071426] border border-slate-700 text-sm text-[#F8FAFC]"
            />
            <textarea
              rows={3}
              value={projects}
              onChange={(e) => setProjects(e.target.value)}
              placeholder={lang === 'en' ? 'Key Projects' : 'أهم المشاريع'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#071426] border border-slate-700 text-sm text-[#F8FAFC]"
            />
            <input
              type="text"
              value={education}
              onChange={(e) => setEducation(e.target.value)}
              placeholder={lang === 'en' ? 'Education' : 'التعليم'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#071426] border border-slate-700 text-sm text-[#F8FAFC]"
            />

            <button
              type="button"
              onClick={() => window.print()}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white text-sm font-semibold hover:opacity-90"
            >
              <Printer className="w-4 h-4" />
              <span>{lang === 'en' ? 'Print / Save as PDF' : 'طباعة / حفظ PDF'}</span>
            </button>
          </div>

          {/* Live CV Preview */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-2xl p-8 shadow-2xl space-y-5">
            <div className="border-b-2 border-blue-600 pb-4">
              <h2 className="text-2xl font-bold text-slate-900">{name}</h2>
              <p className="text-blue-600 font-semibold">{role}</p>
              <p className="text-xs text-slate-600 mt-1">
                {email} • {github}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
                Summary
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">{summary}</p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1.5">
                Technical Skills
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {skills
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-0.5 rounded bg-slate-100 text-slate-800 text-xs font-medium"
                    >
                      {s}
                    </span>
                  ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
                Projects
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">{projects}</p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
                Education
              </h3>
              <p className="text-sm text-slate-700">{education}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
