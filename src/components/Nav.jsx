import { useEffect, useState } from 'react';
import { certifications, profile } from '../data/content';
import Logo from './Logo';

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  // Only shown once there is at least one certificate in content.js
  { id: 'certificates', label: 'Certificates', show: certifications.length > 0 },
  { id: 'contact', label: 'Contact' },
].filter((l) => l.show !== false);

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
          <Logo size={40} label={`${profile.name} logo`} />
          <span className="nav__brandtext">
            {profile.name} Siam
            <em>Personal Portfolio</em>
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
