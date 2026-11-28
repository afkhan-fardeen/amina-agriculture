/* eslint-disable @next/next/no-img-element */
import T from './T';

export default function Contact() {
  return (
    <>
      <section className="s contact" id="contact">
        <div className="wrap">
          <div className="cgrid">
            <div className="rv">
              <T k="ctEyebrow" as="div" className="eyebrow" />
              <T k="ctTitle" as="h2" />
              <T k="ctP" as="p" className="lead" />
              </div>
            <div className="quote rv" id="quote">
              <T k="qTitle" as="h3" />
              <T k="qHint" as="p" className="hint" />
              <T k="ctaWa" as="a" className="btn btn-gold" href="https://wa.me/97339197532?text=Hello%20Amina%20Agriculture%2C%20I%20would%20like%20a%20quotation." target="_blank" rel="noopener" />
              <T k="ctaCall2" as="a" className="btn btn-line dark" href="tel:+97339197532" />
              <T k="ctaMail" as="a" className="btn btn-line dark" href="mailto:aminaagriculture@yahoo.com" />
              <dl className="details">
                <div><T k="i1" as="dt" /><T k="i1v" as="dd" /></div>
                <div><T k="i2" as="dt" /><dd dir="ltr"><a href="tel:+97317760450">+973 1776 0450</a></dd></div>
                <div><T k="i3" as="dt" /><T k="i3v" as="dd" /></div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
