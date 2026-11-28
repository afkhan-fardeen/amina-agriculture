/* eslint-disable @next/next/no-img-element */
import T from './T';

export default function Hero() {
  return (
    <>
      <section className="hero" id="hero" aria-label="From sand to shade">
        <div className="stick" id="stick">
          <picture><source media="(max-width:760px)" srcSet="/assets/hero-m.webp" /><img className="herobg" id="herobg" src="/assets/hero-d.webp" alt="Modern house with a trimmed green lawn beside a tall hedge" fetchPriority="high" decoding="async" /></picture>
          <div className="shade"></div>
          <div className="chaps">
            <div className="chap c0"><div className="wrap"><div className="in">
              <T k="heroEyebrow" as="div" className="eyebrow" />
              <T k="heroTitle" as="h1" />
              <T k="heroSub" as="p" />
              <div className="cta">
                <T k="ctaQuote" as="a" className="btn btn-gold" href="https://wa.me/97339197532?text=Hello%20Amina%20Agriculture%2C%20I%20would%20like%20a%20quotation." target="_blank" rel="noopener" />
                <T k="ctaCall2" as="a" className="btn btn-line" href="tel:+97339197532" />
              </div>
            </div></div></div>
          </div>
        </div>
      </section>
    </>
  );
}
