/* eslint-disable @next/next/no-img-element */
import T from './T';
import LangToggle from './LangToggle';

export default function Header() {
  return (
    <>
      <header id="top">
        <div className="wrap nav">
          <a className="brand" href="#top" aria-label="Amina Agriculture — home">
            <img src="/assets/logo-mark.svg" alt="" width="46" height="46" />
            <span><T k="brand" as="b" /><T k="brandSub" as="small" /></span>
          </a>
          <nav className="links" aria-label="Main">
            <T k="nav1" as="a" className="l" href="#services" />
            <T k="nav2" as="a" className="l" href="#work" />
            <T k="nav3" as="a" className="l" href="#clients" />
            <T k="nav4" as="a" className="l" href="#contact" />
            <T k="navCta" as="a" className="btn btn-gold nav-cta" href="https://wa.me/97339197532?text=Hello%20Amina%20Agriculture%2C%20I%20would%20like%20a%20quotation." target="_blank" rel="noopener" />
            <LangToggle />
          </nav>
        </div>
      </header>
    </>
  );
}
