import { EDUCATION, EXPERIENCE } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function JourneySection() {
  const [ref, isVisible] = useRevealOnScroll();

  return (
    <section
      ref={ref}
      id="journey"
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <div className="section-heading-group">
            <span className="section-eyebrow">05 & 06 — EXPERIENCE & EDUCATION</span>
            <h2 className="section-title">Journey</h2>
          </div>
          <p className="section-lead">
            Public-sector cybersecurity governance internship and academic foundation in
            Informatics Engineering.
          </p>
        </div>

        <div className="journey-stack">
          <article id="experience" className="journey-card">
            <div className="journey-aside">
              <span className="journey-kicker">{EXPERIENCE.kicker}</span>
              <span className="journey-period">{EXPERIENCE.period}</span>
            </div>

            <div className="journey-main">
              <h3 className="journey-org">{EXPERIENCE.organization}</h3>
              <p className="journey-role">{EXPERIENCE.role}</p>

              <p className="journey-context">
                <strong>About the Institution: </strong>
                {EXPERIENCE.institutionAbout}
              </p>

              <span className="journey-label">Key Contributions</span>
              <ul className="journey-bullets">
                {EXPERIENCE.contributions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </article>

          <article id="education" className="journey-card">
            <div className="journey-aside">
              <span className="journey-kicker">{EDUCATION.kicker}</span>
              <span className="journey-period">{EDUCATION.period}</span>
            </div>

            <div className="journey-main">
              <h3 className="journey-org">{EDUCATION.organization}</h3>
              <p className="journey-role">{EDUCATION.role}</p>

              <ul className="journey-bullets">
                {EDUCATION.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
