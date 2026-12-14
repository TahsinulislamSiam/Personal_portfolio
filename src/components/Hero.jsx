import { profile, stats, marqueeTop, marqueeBottom } from '../data/content';
import Icon from './Icon';
import Marquee from './Marquee';
import GradientText from './reactbits/GradientText';
import { openMailto } from '../lib/email';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="shell hero__inner">
        <p className="hero__badge reveal">
          <span className="hero__pulse" aria-hidden="true" />
          {profile.availability}
        </p>

        <h1 className="hero__title reveal" style={{ '--d': '0.06s' }}>
          <span className="hero__title-line">Tahsinul Islam</span>
          <span className="hero__title-line">
            <GradientText
              colors={['#ff8a63', '#ffb199', '#c11c1c', '#ff8a63']}
              variant="linear"
              angle={100}
              scale={4}
              animationSpeed={11}
              glow={0.28}
            >
              Siam
            </GradientText>
          </span>
        </h1>

        <p className="hero__role reveal" style={{ '--d': '0.12s' }}>
          <span className="hero__role-dash" aria-hidden="true" />
          {profile.role}
        </p>

        <p className="hero__tagline reveal" style={{ '--d': '0.18s' }}>
          {profile.tagline}
        </p>

        <div className="hero__meta reveal" style={{ '--d': '0.22s' }}>
          <span>
            <Icon name="pin" size={15} /> {profile.location}
          </span>
          <span className="hero__meta-sep" aria-hidden="true" />
          <span>
            <Icon name="spark" size={15} /> {profile.program}
          </span>
        </div>

        <div className="hero__actions reveal" style={{ '--d': '0.26s' }}>
          <a className="btn btn--primary" href="#work">
            View my work <Icon name="arrow" size={16} />
          </a>
          <a
            className="btn btn--ghost"
            href={`mailto:${profile.email}`}
            onClick={(event) => {
              event.preventDefault();
              openMailto(profile.email);
            }}
          >
            <Icon name="mail" size={16} /> Get in touch
          </a>
        </div>

        <dl className="hero__stats reveal" style={{ '--d': '0.32s' }}>
          {stats.map((s) => (
            <div className="hero__stat" key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="hero__marquees">
        <Marquee items={marqueeTop} speed={46} variant="accent" ariaLabel="Focus areas" />
        <Marquee
          items={marqueeBottom}
          speed={54}
          direction="right"
          variant="muted"
          ariaLabel="Tools and technologies"
        />
      </div>
    </section>
  );
}
