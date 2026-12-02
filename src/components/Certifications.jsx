import { certifications } from '../data/content';
import Icon from './Icon';
import SpotlightCard from './reactbits/SpotlightCard';

/** Turns "Coursera · DeepLearning.AI" or "freeCodeCamp" into "CD" / "F". */
function monogram(issuer = '') {
  const words = issuer
    .split(/[·|/,]|\s+/)
    .map((w) => w.trim())
    .filter(Boolean);
  if (!words.length) return '✓';
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export default function Certifications() {
  if (!certifications.length) return null;

  return (
    <section className="section section--hairline" id="certificates">
      <div className="shell">
        <div className="skills__head reveal">
          <div>
            <p className="eyebrow">Certifications</p>
            <h2 className="section-title">Certified &amp; verified</h2>
          </div>
          <p className="section-lead">
            Courses and programmes I completed alongside my degree — where a lot of the practical
            tooling behind the projects above comes from.
            <span className="certs__count">
              {certifications.length} credential{certifications.length === 1 ? '' : 's'}
            </span>
          </p>
        </div>

        <ul className="certs__grid">
          {certifications.map((c) => (
            <li className="cert-item reveal" key={`${c.title}-${c.issuer}`}>
              <SpotlightCard
                className="cert"
                style={{
                  padding: 0,
                  backgroundColor: 'transparent',
                  boxShadow: 'none',
                  '--spotlight-card-border': 'transparent',
                }}
                spotlightColor="rgba(53, 224, 200, 1)"
                intensity={0.13}
                spotlightSize={260}
                softness={0.8}
                borderGlow={0.45}
                proximity={110}
              >
                <div className="cert__body">
                  <div className="cert__top">
                    <span className="cert__badge" aria-hidden="true">
                      {monogram(c.issuer)}
                    </span>
                    {c.date && <span className="cert__date">{c.date}</span>}
                  </div>

                  <h3 className="cert__title">{c.title}</h3>
                  <p className="cert__issuer">{c.issuer}</p>

                  {c.skills?.length > 0 && (
                    <ul className="cert__tags">
                      {c.skills.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  )}

                  {(c.credentialId || (c.href && c.href !== '#')) && (
                    <div className="cert__foot">
                      {c.credentialId && (
                        <span className="cert__id">
                          <Icon name="badge" size={14} />
                          ID {c.credentialId}
                        </span>
                      )}
                      {c.href && c.href !== '#' && (
                        <a
                          className="cert__link"
                          href={c.href}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          Verify
                          <Icon name="external" size={14} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
