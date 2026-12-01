import { SKILLS } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function SkillsSection() {
  const [ref, isVisible] = useRevealOnScroll();

  return (
    <section
      ref={ref}
      id="skills"
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <div className="section-heading-group">
            <span className="section-eyebrow">04 — WHAT I DO</span>
            <h2 className="section-title">My Skills</h2>
          </div>
          <p className="section-lead">
            Technologies, development tools, and collaborative habits applied across web
            engineering and data-driven software delivery.
          </p>
        </div>

        <div className="skills-grid">
          {SKILLS.map((group) => (
            <article key={group.index} className="skill-card">
              <div className="skill-card-head">
                <span className="skill-index">{group.index}</span>
                <h3 className="skill-title">{group.title}</h3>
              </div>

              <div className="tag-list">
                {group.items.map((item) => (
                  <span key={item} className="tag-pill">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
