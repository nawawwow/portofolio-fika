import { useRef, useState } from 'react';
import { CERTIFICATIONS, CERT_FILTERS } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { FlipCertificate } from './FlipCertificate';

export function CertificationsSection({ onInspect }) {
  const [ref, isVisible] = useRevealOnScroll();
  const [activeFilter, setActiveFilter] = useState('all');
  const [flippedMap, setFlippedMap] = useState({});
  const lastTriggerRef = useRef(null);

  const filtered =
    activeFilter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((item) => item.category === activeFilter);

  const countForFilter = (filterId) =>
    filterId === 'all'
      ? CERTIFICATIONS.length
      : CERTIFICATIONS.filter((item) => item.category === filterId).length;

  const toggleFlip = (id) => {
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOpenModal = (cert, triggerElement) => {
    lastTriggerRef.current = triggerElement;
    const initialSide = flippedMap[cert.id] && cert.backImg ? 'back' : 'front';
    onInspect(cert, initialSide, () => lastTriggerRef.current?.focus());
  };

  return (
    <section
      ref={ref}
      id="certifications"
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <div className="section-heading-group">
            <span className="section-eyebrow">07 — ACHIEVEMENTS</span>
            <h2 className="section-title">Certifications</h2>
          </div>

          <div className="cert-filters" role="group" aria-label="Filter certifications">
            {CERT_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`filter-pill ${activeFilter === filter.id ? 'is-active' : ''}`}
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label} ({countForFilter(filter.id)})
              </button>
            ))}
          </div>
        </div>

        <div className="cert-grid">
          {filtered.map((cert) => {
            const isFlipped = Boolean(flippedMap[cert.id]);
            return (
              <article key={cert.id} className="cert-card">
                <div>
                  <p className="cert-card-meta">
                    {cert.date} · {cert.issuer}
                  </p>
                  <h3 className="cert-card-title">{cert.title}</h3>
                  <p className="cert-card-issuer">{cert.subtitle}</p>
                </div>

                <div className="cert-media-box">
                  {cert.kind === 'flip' && (
                    <FlipCertificate
                      title={cert.title}
                      frontImg={cert.frontImg}
                      backImg={cert.backImg}
                      frontAlt={cert.frontAlt}
                      backAlt={cert.backAlt}
                      shape={cert.shape}
                      isFlipped={isFlipped}
                      onToggleFlip={() => toggleFlip(cert.id)}
                    />
                  )}

                  {cert.kind === 'single' && (
                    <div className="cert-static-frame">
                      <img src={cert.frontImg} alt={cert.frontAlt} loading="lazy" />
                    </div>
                  )}

                  {cert.kind === 'badge' && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-badge-link"
                      aria-label={`View Credly credential for ${cert.title}`}
                    >
                      <img
                        src={cert.frontImg}
                        alt={cert.frontAlt}
                        className="cert-badge-img"
                        loading="lazy"
                      />
                    </a>
                  )}
                </div>

                <div className="cert-card-actions">
                  {cert.kind === 'flip' ? (
                    <button
                      type="button"
                      className="cert-action-btn"
                      onClick={() => toggleFlip(cert.id)}
                    >
                      ↻ {isFlipped ? 'Show Front' : 'Flip Transcript'}
                    </button>
                  ) : cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-action-btn"
                    >
                      Verify on Credly ↗
                    </a>
                  ) : (
                    <span className="cert-card-meta">Verified Training</span>
                  )}

                  <button
                    type="button"
                    className="cert-action-btn"
                    onClick={(event) => handleOpenModal(cert, event.currentTarget)}
                  >
                    ⊕ Zoom View
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
