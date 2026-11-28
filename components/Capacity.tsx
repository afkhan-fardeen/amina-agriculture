/* eslint-disable @next/next/no-img-element */
import T from './T';

export default function Capacity() {
  return (
    <>
      <section className="s cap-s" id="capacity">
        <div className="wrap">
          <div className="head rv">
            <div><T k="cpEyebrow" as="div" className="eyebrow" /><T k="cpTitle" as="h2" /></div>
            <T k="cpSub" as="p" />
          </div>
          <div className="cap rv">
            <div><b>25</b><T k="cp1" as="span" /></div>
            <div><b>3</b><T k="cp2" as="span" /></div>
            <div><b>5</b><T k="cp3" as="span" /></div>
            <div><b>7</b><T k="cp4" as="span" /></div>
          </div>
        </div>
      </section>
    </>
  );
}
