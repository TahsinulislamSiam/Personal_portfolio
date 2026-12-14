import { useState } from 'react';
import { profile } from '../data/content';
import { copyText, openMailto } from '../lib/email';
import Icon from './Icon';

export default function Contact() {
  const [copyState, setCopyState] = useState('idle');

  async function onCopyEmail() {
    let ok = false;
    try {
      ok = await copyText(profile.email);
    } catch {
      ok = false;
    }
    setCopyState(ok ? 'copied' : 'failed');
    window.setTimeout(() => setCopyState('idle'), ok ? 2200 : 5000);
  }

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
            <a
              className="btn btn--primary"
              href={`mailto:${profile.email}`}
              onClick={(event) => {
                event.preventDefault();
                openMailto(profile.email);
              }}
            >
              <Icon name="mail" size={16} /> {profile.email}
            </a>
            <button
              type="button"
              className="btn btn--ghost contact__copy"
              onClick={onCopyEmail}
              aria-label={`Copy ${profile.email} to the clipboard`}
            >
              <Icon name={copyState === 'copied' ? 'check' : 'copy'} size={16} />{' '}
              {copyState === 'copied' ? 'Copied' : 'Copy'}
            </button>
            <a
              className="btn btn--ghost"
              href={profile.resume}
              download="Tahsinul-Islam-Siam-CV.pdf"
            >
              <Icon name="download" size={16} /> Download CV
            </a>
          </div>

          {copyState === 'failed' ? (
            <p className="contact__copy-fail">
              The browser blocked the clipboard — the address is{' '}
              <strong>{profile.email}</strong>
            </p>
          ) : null}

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
