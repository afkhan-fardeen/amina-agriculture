/* eslint-disable @next/next/no-img-element */
import T from './T';

export default function Care() {
  return (
    <>
      <section className="s" id="care">
        <div className="wrap split">
          <div className="pic rv"><img src="/assets/hero.webp" alt="Automatic sprinkler watering a lawn beside a modern building" loading="lazy" /></div>
          <div className="rv">
            <T k="mtEyebrow" as="div" className="eyebrow" />
            <T k="mtTitle" as="h2" />
            <T k="mtP" as="p" />
            <ul className="ticks">
              <T k="t1" as="li" />
              <T k="t2" as="li" />
              <T k="t3" as="li" />
              <T k="t4" as="li" />
            </ul>
            <div className="brands"><T k="brandsLbl" as="span" /><b>Rain Bird</b><b>Hunter</b><b>NIBCO</b></div>
            <div className="chips">
              <T k="cert1" as="span" className="chip" />
              <T k="cert2" as="span" className="chip" />
              <T k="cert3" as="span" className="chip" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
