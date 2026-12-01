import { ABOUT } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function AboutSection() {
  const [ref, isVisible] = useRevealOnScroll();

  return (
    <section
      ref={ref}
      id="about"
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <div className="section-heading-group">
            <span className="section-eyebrow">{ABOUT.eyebrow}</span>
            <h2 className="section-title">{ABOUT.title}</h2>
          </div>
        </div>

        <div className="about-grid">
          <div className="about-prose">
            {ABOUT.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <aside className="about-highlights" aria-label="Academic and program highlights">
            {ABOUT.highlights.map((item) => (
              <div key={item.value} className="highlight-item">
                <div className="highlight-value">{item.value}</div>
                <div className="highlight-label">{item.label}</div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
