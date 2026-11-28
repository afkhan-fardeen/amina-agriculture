'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Lang } from '@/lib/i18n';

type Ctx = { lang: Lang; toggle: () => void };
const LangContext = createContext<Ctx>({ lang: 'en', toggle: () => {} });
export const useLang = () => useContext(LangContext);

const TITLES: Record<Lang, string> = {
  en: 'Amina Agriculture — Irrigation & Landscaping, Bahrain',
  ar: 'أمينة الزراعية — ري وتنسيق حدائق في البحرين',
};

export default function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');

  // Restore ?lang=ar|en or the saved choice after hydration (keeps SSR markup stable).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('lang');
    let saved: string | null = null;
    try { saved = localStorage.getItem('amina-lang'); } catch {}
    const next = q === 'ar' || q === 'en' ? q : saved;
    if (next === 'ar') setLang('ar');
  }, []);

  useEffect(() => {
    const el = document.documentElement;
    el.lang = lang;
    el.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = TITLES[lang];
    try { localStorage.setItem('amina-lang', lang); } catch {}
  }, [lang]);

  const toggle = useCallback(() => setLang((l) => (l === 'ar' ? 'en' : 'ar')), []);
  const value = useMemo(() => ({ lang, toggle }), [lang, toggle]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}
