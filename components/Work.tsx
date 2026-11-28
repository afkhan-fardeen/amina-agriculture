/* eslint-disable @next/next/no-img-element */
import T from './T';

export default function Work() {
  return (
    <>
      <section className="s work-s" id="work">
        <div className="wrap">
          <div className="head rv">
            <div><T k="wkEyebrow" as="div" className="eyebrow" /><T k="wkTitle" as="h2" /></div>
            <T k="wkSub" as="p" />
          </div>
          <div className="work rv">
            <figure><img src="/assets/work-villa.webp" alt="Villa garden with palms and stepping-stone path" loading="lazy" /><figcaption><T k="w1" as="span" /><T k="wTag" as="small" /></figcaption></figure>
            <figure><img src="/assets/work-water.webp" alt="Waterfall and pond with garden path" loading="lazy" /><figcaption><T k="w2" as="span" /><T k="wTag" as="small" /></figcaption></figure>
            <figure><img src="/assets/work-golf.webp" alt="Golf course turf with date palms" loading="lazy" /><figcaption><T k="w3" as="span" /><T k="wTag" as="small" /></figcaption></figure>
          </div>
        </div>
      </section>
    </>
  );
}
