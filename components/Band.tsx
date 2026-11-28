/* eslint-disable @next/next/no-img-element */
import T from './T';

export default function Band() {
  return (
    <>
      <section className="band" aria-label="Palms and landscape lighting">
        <img id="bandimg" src="/assets/band.webp" alt="Palm-lined paved walkway lit at dusk" loading="lazy" />
        <div className="wrap rv"><T k="bdEyebrow" as="div" className="eyebrow" /><T k="bdTitle" as="h2" /></div>
      </section>
    </>
  );
}
