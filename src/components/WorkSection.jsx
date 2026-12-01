import { PROJECTS } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function WorkSection() {
  const [ref, isVisible] = useRevealOnScroll();

  return (
    <section
      ref={ref}
      id="work"
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <div className="section-heading-group">
            <span className="section-eyebrow">03 — SELECTED WORK</span>
            <h2 className="section-title">Recent Work</h2>
          </div>
          <p className="section-lead">
            Full-stack web applications and collaborative software systems built across
            undergraduate research, MSIB independent study, and coursework.
          </p>
        </div>

        <div className="work-list">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className={`project-card ${idx % 2 === 1 ? 'project-card--reverse' : ''}`}
            >
              <div className="project-media">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="project-img"
                  loading="lazy"
                />
              </div>

              <div className="project-body">
                <span className="project-meta">
                  {project.index} · {project.type} · {project.period}
                </span>

                <h3 className="project-title">{project.title}</h3>

                <p className="project-desc">{project.summary}</p>

                <ul className="project-highlights">
                  {project.highlights.map((bullet, bulletIdx) => (
                    <li key={bulletIdx}>{bullet}</li>
                  ))}
                </ul>

                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Repository ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
