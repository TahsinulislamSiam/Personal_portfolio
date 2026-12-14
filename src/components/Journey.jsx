import { education, timeline } from '../data/content';

export default function Journey() {
  return (
    <section className="section section--hairline" id="journey">
      <div className="shell">
        <div className="skills__head reveal">
          <div>
            <p className="eyebrow">Journey</p>
            <h2 className="section-title">Education &amp; direction</h2>
          </div>
          <p className="section-lead">
            Where I studied, and the path that got me from first web pages to reinforcement learning
            research.
          </p>
        </div>

        <div className="journey__grid">
          <div className="edu reveal">
            {education.map((e) => (
              <article className="edu__card" key={e.title}>
                <p className="edu__period">{e.period}</p>
                <h3>{e.title}</h3>
                <p className="edu__place">{e.place}</p>
                <p className="edu__detail">{e.detail}</p>
                <dl className="edu__facts">
                  <div>
                    <dt>CGPA</dt>
                    <dd>~3.80 / 4.00</dd>
                  </div>
                  <div>
                    <dt>Year</dt>
                    <dd>4th (final)</dd>
                  </div>
                  <div>
                    <dt>Graduation</dt>
                    <dd>April 2027</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="timeline-wrap reveal">
            {/* the light that travels down the 2026 → 2023 spine */}
            <span className="timeline__spark" aria-hidden="true" />

            <ol className="timeline">
              {timeline.map((t) => (
                <li className="timeline__item" key={t.title}>
                  <span className="timeline__dot" aria-hidden="true" />
                  <p className="timeline__period">{t.period}</p>
                  <h3 className="timeline__title">{t.title}</h3>
                  <p className="timeline__text">{t.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
