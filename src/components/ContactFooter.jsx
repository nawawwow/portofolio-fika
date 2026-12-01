import { CONTACT, PROFILE } from '../data/portfolioData';
import { HankoSeal, WisteriaButterfly } from './SumiArtworks';

export function ContactFooter() {
  return (
    <footer className="contact-footer" id="contact">
      <div className="contact-aura" aria-hidden="true" />

      <div className="container contact-inner">
        <span className="contact-eyebrow">{CONTACT.eyebrow}</span>
        <h2 className="contact-title">{CONTACT.title}</h2>
        <p className="contact-copy">{CONTACT.description}</p>

        <div className="contact-actions">
          {CONTACT.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="contact-pill"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="footer-wordmark" aria-hidden="true">
          {PROFILE.shortName}
        </div>

        <div className="footer-bottom">
          <span>© 2026 {PROFILE.name}</span>
          <span className="footer-meta-right">
            <span>Built with React & Editorial Washi Craft</span>
            <WisteriaButterfly variant="light" className="footer-butterfly" />
            <HankoSeal label={PROFILE.monogram} size="sm" />
          </span>
        </div>
      </div>
    </footer>
  );
}
