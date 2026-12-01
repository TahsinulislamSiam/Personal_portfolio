import { useEffect, useState } from 'react';
import { profile } from '../data/content';

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner shell">
        <a href="#top" className="nav__brand" aria-label="Back to top">
          <span className="nav__mark">TS</span>
          <span className="nav__brandtext">
            {profile.shortName}
            <em>portfolio</em>
          </span>
        </a>

        <nav className="nav__links" aria-label="Sections">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} data-navlink className="nav__link">
              {l.label}
            </a>
          ))}
        </nav>

        <a className="nav__cta" href="#contact">
          Let&rsquo;s talk
        </a>

        <button
          type="button"
          className={`nav__burger ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className={`nav__drawer ${open ? 'is-open' : ''}`}>
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="#contact" onClick={() => setOpen(false)} className="nav__drawer-cta">
          Let&rsquo;s talk
        </a>
      </div>
    </header>
  );
}
