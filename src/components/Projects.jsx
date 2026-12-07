import { projects, profile } from '../data/content';
import Icon from './Icon';
import SpotlightCard from './reactbits/SpotlightCard';

function ProjectCard({ p, index }) {
  return (
    <SpotlightCard
      className={`project reveal ${p.featured ? 'project--wide' : ''}`}
      style={{
        '--d': `${0.05 * index}s`,
        padding: 0,
        backgroundColor: 'transparent',
        boxShadow: 'none',
        '--spotlight-card-border': 'transparent',
      }}
      spotlightColor="rgba(255, 106, 61, 1)"
      intensity={0.16}
      spotlightSize={360}
      softness={0.78}
      borderGlow={0.55}
      proximity={140}
      smoothing={0.35}
    >
      <div className="project__body">
        {p.image && (
          <figure className="project__media">
            <img
              src={p.image}
              alt={p.imageAlt || `${p.title} preview`}
              decoding="async"
            />
          </figure>
        )}

        <div className="project__inner">
          <header className="project__head">
          <span className="project__index">{String(index + 1).padStart(2, '0')}</span>
          <span className="project__year">{p.year}</span>
        </header>

        <p className="project__cat">{p.category}</p>
        <h3 className="project__title">{p.title}</h3>
        <p className="project__summary">{p.summary}</p>

        {p.bullets?.length > 0 && (
          <ul className="project__bullets">
            {p.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}

        <ul className="project__tags">
          {p.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <footer className="project__links">
          {p.links.map((l) => (
            <a key={l.label} href={l.href} className="project__link">
              {l.label} <Icon name="external" size={14} />
            </a>
          ))}
        </footer>
        </div>
      </div>
    </SpotlightCard>
  );
}

export default function Projects() {
  return (
    <section className="section section--hairline" id="work">
      <div className="shell">
        <div className="skills__head reveal">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title">Projects &amp; research</h2>
          </div>
          <p className="section-lead">
            A mix of shipped code, analysis and research. Each card says what the work actually
            involved — not just the tech stack.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((p, i) => (
            <ProjectCard p={p} index={i} key={p.title} />
          ))}
        </div>

        <p className="projects__note reveal">
          More experiments live on{' '}
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}
