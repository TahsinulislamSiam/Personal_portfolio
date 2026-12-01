import { profile } from '../data/content';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <p className="footer__name">
          <span className="nav__mark nav__mark--sm">TS</span>
          {profile.name}
        </p>
        <p className="footer__meta">
          Built with React &amp; Vite · {YEAR} · {profile.location}
        </p>
        <a className="footer__top" href="#top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
