/* eslint-disable @next/next/no-img-element */
import T from './T';

export default function Services() {
  return (
    <>
      <section className="s" id="services">
        <div className="wrap svc">
          <div className="lead rv">
            <T k="svcEyebrow" as="div" className="eyebrow" />
            <T k="svcTitle" as="h2" />
            <T k="svcSub" as="p" />
          </div>
          <div className="rows">
            <article className="row rv"><div className="ico"><svg viewBox="0 0 28 28"><path d="M14 25v-9"/><path d="M11 16h6"/><path d="M14 13V5"/><path d="M10.5 12.5 6 7"/><path d="M17.5 12.5 22 7"/><path d="M8 25h12"/><circle cx="14" cy="3.2" r=".9"/><circle cx="5" cy="5.6" r=".9"/><circle cx="23" cy="5.6" r=".9"/></svg></div><div><T k="c1t" as="h3" /><T k="c1p" as="p" /></div></article>
            <article className="row rv"><div className="ico"><svg viewBox="0 0 28 28"><path d="M13 25c0-6 .6-10 2-14"/><path d="M15 11c-4-1.5-8-.5-10.5 3"/><path d="M15 11c4-2.5 8-1.5 9.5 1.5"/><path d="M15 11c-1-4-3.5-6-7-6"/><path d="M15 11c1.5-4 4-5.8 7.5-5.5"/><path d="M15 11V4"/><path d="M8 25h11"/></svg></div><div><T k="c2t" as="h3" /><T k="c2p" as="p" /></div></article>
            <article className="row rv"><div className="ico"><svg viewBox="0 0 28 28"><path d="M3 9h22"/><path d="M6 9v16"/><path d="M22 9v16"/><path d="M9 5v4M14 5v4M19 5v4"/><path d="M3 25h22"/></svg></div><div><T k="c3t" as="h3" /><T k="c3p" as="p" /></div></article>
            <article className="row rv"><div className="ico"><svg viewBox="0 0 28 28"><path d="M14 24v-9"/><path d="M14 15c0-5-3.5-8-6.5-8"/><path d="M14 15c0-5 3.5-8 6.5-8"/><path d="M14 15c0-3 0-6 0-9"/><path d="M5 24h18"/><path d="M7 24c0-2.4 3-3.6 7-3.6s7 1.2 7 3.6"/></svg></div><div><T k="c4t" as="h3" /><T k="c4p" as="p" /></div></article>
            <article className="row rv"><div className="ico"><svg viewBox="0 0 28 28"><circle cx="8" cy="21" r="3"/><circle cx="20" cy="21" r="3"/><path d="M10.2 18.8 21 5"/><path d="M17.8 18.8 7 5"/></svg></div><div><T k="c5t" as="h3" /><T k="c5p" as="p" /></div></article>
            <article className="row rv"><div className="ico"><svg viewBox="0 0 28 28"><path d="M4 9.5 14 5l10 4.5v10L14 24 4 19.5z"/><path d="M4 9.5 14 14l10-4.5"/><path d="M14 14v10"/></svg></div><div><T k="c6t" as="h3" /><T k="c6p" as="p" /></div></article>
          </div>
        </div>
      </section>
    </>
  );
}
