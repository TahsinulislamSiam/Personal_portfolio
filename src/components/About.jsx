import { profile, highlights, approach } from '../data/content';
import Icon from './Icon';
import { openMailto } from '../lib/email';

export default function About() {
  return (
    <section className="section section--hairline" id="about">
      <div className="shell">
        <div className="about__grid">
          <div className="about__copy reveal">
            <p className="eyebrow">About me</p>
            <h2 className="section-title">
              Engineer by training, <span className="grad-text">analyst by habit</span>
            </h2>
            <p className="section-lead">{profile.intro}</p>
            <p className="about__para">
              I&rsquo;m most useful where a problem needs both a working product and a defensible answer:
              a front end that people actually enjoy using, behind it a dataset that has been cleaned,
              questioned and turned into a model or a chart someone can act on.
            </p>
            <p className="about__para">
              Right now my research interest is reinforcement learning for autonomous vehicles —
              specifically how a policy learns safe, smooth driving behaviour in simulation, and how
              honestly we can report what it actually learned.
            </p>

            <ul className="about__links">
              <li>
                <a className="inline-link" href={profile.github} target="_blank" rel="noreferrer">
                  <Icon name="github" size={16} /> GitHub
                </a>
              </li>
              <li>
                <a className="inline-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Icon name="linkedin" size={16} /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  className="inline-link"
                  href={`mailto:${profile.email}`}
                  onClick={(event) => {
                    event.preventDefault();
                    openMailto(profile.email);
                  }}
                >
                  <Icon name="mail" size={16} /> {profile.email}
                </a>
              </li>
            </ul>
          </div>

          <figure className="about__photo reveal" style={{ '--d': '0.08s' }}>
            <img
              src="/portrait.jpg"
              alt={`Portrait of ${profile.name}`}
              width={1086}
              height={1448}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="about__photo-cap">
              <span className="about__photo-dot" aria-hidden="true" />
              {profile.shortName} · {profile.location}
            </figcaption>
          </figure>
        </div>

        <ul className="about__cards">
          {highlights.map((h, i) => (
            <li className="about__card reveal" key={h.title} style={{ '--d': `${0.06 * i}s` }}>
              <span className="about__icon">
                <Icon name={h.icon} size={20} />
              </span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </li>
          ))}
        </ul>

        <ol className="about__approach">
          {approach.map((a, i) => (
            <li className="about__approach-item" key={a.title}>
              <span className="about__approach-num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
