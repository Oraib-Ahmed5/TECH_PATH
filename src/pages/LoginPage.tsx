import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, Loader2, Lock, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export const LoginPage: React.FC = () => {
  const { lang } = useLanguage();
  const { loginWithEmail, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 6) {
      setError(
        lang === 'en'
          ? 'Please enter a valid email and password (min 6 chars).'
          : 'يرجى إدخال بريد إلكتروني صحيح وكلمة مرور (6 أحرف على الأقل).'
      );
      return;
    }

    setIsLoading(true);
    setError('');
    try {
      await loginWithEmail(email, password);
      setSuccess(
        lang === 'en' ? 'Signed in successfully! Redirecting...' : 'تم تسجيل الدخول بنجاح!'
      );
      setTimeout(() => navigate('/'), 600);
    } catch (err: unknown) {
      const msg = (err as { message?: string }).message || 'Authentication failed.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogle = async () => {
    setIsLoading(true);
    setError('');
    try {
      await loginWithGoogle();
      setSuccess(
        lang === 'en' ? 'Signed in with Google! Redirecting...' : 'تم تسجيل الدخول بحساب Google!'
      );
      setTimeout(() => navigate('/'), 600);
    } catch (err: unknown) {
      const msg = (err as { message?: string }).message || 'Google sign-in failed.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[82vh] bg-tech-grid flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md glass-card rounded-2xl p-7 sm:p-8 space-y-6 border border-cyan-500/30">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#22D3EE] flex items-center justify-center mx-auto shadow-lg shadow-cyan-500/20">
            <Compass className="w-6 h-6 text-white" />
          </div>
          <h1 className="font-display font-bold text-2xl text-[#F8FAFC]">
            {lang === 'en' ? 'Sign In to TECH PATH' : 'تسجيل الدخول إلى TECH PATH'}
          </h1>
          <p className="text-xs text-[#94A3B8]">
            {lang === 'en'
              ? 'Save your learning journey, CV, and progress'
              : 'احفظ رحلتك التعليمية وسيرتك الذاتية وتقدمك'}
          </p>
        </div>

        {/* Official Google Sign In Button */}
        <button
          type="button"
          disabled={isLoading}
          onClick={handleGoogle}
          className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl bg-white text-slate-900 font-semibold text-sm hover:bg-slate-100 disabled:opacity-60 transition-colors shadow"
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
          )}
          <span>{lang === 'en' ? 'Continue with Google' : 'المتابعة باستخدام Google'}</span>
        </button>

        <div className="flex items-center gap-3 text-xs text-[#94A3B8]">
          <div className="flex-1 h-px bg-slate-800" />
          <span>{lang === 'en' ? 'or with email' : 'أو عبر البريد الإلكتروني'}</span>
          <div className="flex-1 h-px bg-slate-800" />
        </div>

        {/* Email Form */}
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              placeholder={lang === 'en' ? 'Email address' : 'البريد الإلكتروني'}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#071426] border border-slate-700 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#22D3EE]"
            />
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              placeholder={lang === 'en' ? 'Password' : 'كلمة المرور'}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#071426] border border-slate-700 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#22D3EE]"
            />
          </div>

          {error && (
            <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2">
              {error}
            </p>
          )}
          {success && (
            <p className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-3 py-2">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white font-semibold text-sm hover:opacity-90 disabled:opacity-60"
          >
            {lang === 'en' ? 'Sign In with Email' : 'دخول بالبريد الإلكتروني'}
          </button>
        </form>
      </div>
    </div>
  );
};
