/* eslint-disable @next/next/no-img-element */
import T from './T';

export default function Footer() {
  return (
    <>
      <footer>
        <div className="wrap">
          <div className="fgrid">
            <div className="fbrand">
              <div className="flock">
                <img src="/assets/logo-mark.svg" alt="" width="60" height="60" />
                <div><T k="brand" as="b" /><T k="brandSub" as="small" /></div>
              </div>
              <div className="ar" lang="ar">أمينة للادوات الزراعية والدواجن</div>
              <T k="fTag" as="p" />
            </div>
            <nav className="fcol" aria-label="Footer">
              <T k="fExplore" as="h4" />
              <T k="nav1" as="a" href="#services" />
              <T k="nav2" as="a" href="#work" />
              <T k="nav3" as="a" href="#clients" />
              <T k="nav4" as="a" href="#contact" />
            </nav>
            <div className="fcol">
              <T k="fContact" as="h4" />
              <T k="ctaWa" as="a" href="https://wa.me/97339197532?text=Hello%20Amina%20Agriculture%2C%20I%20would%20like%20a%20quotation." target="_blank" rel="noopener" />
              <a href="tel:+97339197532" dir="ltr">+973 3919 7532</a>
              <a href="mailto:aminaagriculture@yahoo.com">aminaagriculture@yahoo.com</a>
            </div>
          </div>
          <div className="fbar">
            <T k="foot" as="span" />
            <span className="credits"><T k="fCred" as="span" />: Mixkit, <a href="https://unsplash.com/@creatopy" target="_blank" rel="noopener">Creatopy</a>, <a href="https://unsplash.com/@stevosdisposable" target="_blank" rel="noopener">stevosdisposable</a></span>
          </div>
        </div>
      </footer>
    </>
  );
}
