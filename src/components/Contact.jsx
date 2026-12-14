import { profile } from '../data/content';
import Icon from './Icon';

export default function Contact() {
  return (
    <section className="section section--hairline contact" id="contact">
      <div className="shell">
        <div className="contact__card reveal">
          <p className="eyebrow">Contact</p>
          <h2 className="contact__title">
            Let&rsquo;s build something <span className="grad-text">worth showing</span>
          </h2>
          <p className="contact__lead">
            I&rsquo;m looking for internships and software engineering roles across full-stack
            development, data and machine learning — and I&rsquo;m always up for a research
            conversation about reinforcement learning and autonomous driving.
          </p>

          <div className="contact__actions">
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>
              <Icon name="mail" size={16} /> {profile.email}
            </a>
            <a
              className="btn btn--ghost"
              href={profile.resume}
              download="Tahsinul-Islam-Siam-CV.pdf"
            >
              <Icon name="download" size={16} /> Download CV
            </a>
          </div>

          <ul className="contact__links">
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Icon name="github" size={17} /> GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Icon name="linkedin" size={17} /> LinkedIn
              </a>
            </li>
            <li>
              <span>
                <Icon name="pin" size={17} /> {profile.location}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
