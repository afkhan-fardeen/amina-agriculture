'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

/** Page-level motion: Lenis smooth scroll, sticky-header state, hero + band parallax, reveal-on-scroll. */
export default function Behaviors() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('js');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups: Array<() => void> = [];

    // ── Lenis (lenis.dev)
    if (!reduce && !/nolenis=1/.test(window.location.search)) {
      const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, touchMultiplier: 1.2, smoothWheel: true, anchors: false });
      let raf = 0;
      const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      const onClick = (e: MouseEvent) => {
        const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
        if (!a) return;
        const id = a.getAttribute('href') ?? '';
        if (id.length < 2) { e.preventDefault(); lenis.scrollTo(0, { duration: 1.4 }); return; }
        const target = document.querySelector<HTMLElement>(id);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -64, duration: 1.5, easing: (x: number) => 1 - Math.pow(1 - x, 4) });
      };
      document.addEventListener('click', onClick);
      cleanups.push(() => { cancelAnimationFrame(raf); document.removeEventListener('click', onClick); lenis.destroy(); });
    }

    // ── Header state + band parallax + hero parallax
    const header = document.getElementById('top');
    const band = document.getElementById('bandimg');
    const bandWrap = band?.parentElement ?? null;
    const heroBg = document.getElementById('herobg');
    const hero = document.getElementById('hero');
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY, vh = window.innerHeight;
      header?.classList.toggle('solid', y > vh * 0.85);
      if (reduce) return;
      if (band && bandWrap) {
        const r = bandWrap.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) {
          const p = (r.top + r.height / 2 - vh / 2) / vh;
          band.style.transform = `translate3d(0,${(p * -60).toFixed(1)}px,0)`;
        }
      }
      if (heroBg && hero && y <= hero.offsetHeight) heroBg.style.transform = `translate3d(0,${(y * 0.16).toFixed(1)}px,0)`;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener('scroll', onScroll));

    // ── Reveal on scroll
    const els = Array.from(document.querySelectorAll<HTMLElement>('.rv'));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      els.forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 70}ms`; io.observe(el); });
      cleanups.push(() => io.disconnect());
    } else {
      els.forEach((el) => el.classList.add('in'));
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
