'use client';
/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from 'react';
import T from './T';
import LangToggle from './LangToggle';
import { dict } from '@/lib/i18n';
import { useLang } from './LangProvider';

const WA = 'https://wa.me/97339197532?text=Hello%20Amina%20Agriculture%2C%20I%20would%20like%20a%20quotation.';

export default function Header() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (open) closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); burger.current?.focus(); } };
    const onResize = () => { if (window.innerWidth > 900) setOpen(false); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => { document.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); document.documentElement.classList.remove('menu-open'); };
  }, [open]);

  const t = dict[lang];
  return (
    <>
      <header id="top">
        <div className="wrap nav">
          <a className="brand" href="#top" aria-label="Amina Agriculture, home">
            <img src="/assets/logo-mark.svg" alt="" width="46" height="46" />
            <span><T k="brand" as="b" /><T k="brandSub" as="small" /></span>
          </a>
          <nav className="links" aria-label="Main">
            <T k="nav1" as="a" className="l" href="#services" />
            <T k="nav2" as="a" className="l" href="#work" />
            <T k="nav3" as="a" className="l" href="#clients" />
            <T k="nav4" as="a" className="l" href="#contact" />
            <T k="navCta" as="a" className="btn btn-gold nav-cta" href={WA} target="_blank" rel="noopener" />
            <LangToggle />
            <button ref={burger} className="burger" type="button" aria-label={t.menu} aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(true)}>
              <span /><span /><span />
            </button>
          </nav>
        </div>
      </header>
      <div className="scrim" data-open={open} data-lenis-prevent onClick={close} aria-hidden="true" />
      <aside id="drawer" className="drawer" data-open={open} data-lenis-prevent aria-label={t.menu} {...(open ? {} : { inert: true })}>
        <button ref={closeBtn} className="drawer-x" type="button" aria-label={t.close} onClick={() => { close(); burger.current?.focus(); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
        <nav className="drawer-links" aria-label="Menu">
          <T k="nav1" as="a" href="#services" onClick={close} />
          <T k="nav2" as="a" href="#work" onClick={close} />
          <T k="nav3" as="a" href="#clients" onClick={close} />
          <T k="nav4" as="a" href="#contact" onClick={close} />
        </nav>
        <div className="drawer-cta">
          <T k="ctaQuote" as="a" className="btn btn-gold" href={WA} target="_blank" rel="noopener" onClick={close} />
          <T k="ctaCall2" as="a" className="btn btn-line" href="tel:+97339197532" onClick={close} />
        </div>
      </aside>
    </>
  );
}
