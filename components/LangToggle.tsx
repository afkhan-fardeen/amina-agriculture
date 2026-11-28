'use client';

import { useLang } from './LangProvider';

export default function LangToggle() {
  const { lang, toggle } = useLang();
  return (
    <button className="lang" id="lang" type="button" aria-label="Switch language" onClick={toggle}>
      {lang === 'ar' ? 'English' : 'عربي'}
    </button>
  );
}
