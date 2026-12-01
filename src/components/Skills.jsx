import { skillGroups, learning } from '../data/content';
import Icon from './Icon';

export default function Skills() {
  return (
    <section className="section section--hairline" id="skills">
      <div className="shell">
        <div className="skills__head reveal">
          <div>
            <p className="eyebrow">Toolkit</p>
            <h2 className="section-title">What I work with</h2>
          </div>
          <p className="section-lead">
            Honest levels: comfortable, working, and still learning. I&rsquo;d rather label a skill
            correctly than claim everything at expert level.
          </p>
        </div>

        <div className="skills__grid">
          {skillGroups.map((g, i) => (
            <article
              className="skillcard reveal"
              key={g.title}
              style={{ '--d': `${0.05 * i}s` }}
            >
              <header className="skillcard__head">
                <h3>{g.title}</h3>
                <span className={`chip chip--${g.level.toLowerCase()}`}>{g.level}</span>
              </header>
              <ul className="skillcard__list">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="learning reveal">
          <div className="learning__head">
            <Icon name="spark" size={16} />
            <h3>Currently learning</h3>
          </div>
          <ul className="learning__list">
            {learning.map((l) => (
              <li key={l.label}>
                <strong>{l.label}</strong>
                <span>{l.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
