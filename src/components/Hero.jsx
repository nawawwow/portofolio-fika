import { PROFILE } from '../data/portfolioData';
import { EnsoBrushBackdrop, WisteriaButterfly } from './SumiArtworks';

export function Hero() {
  return (
    <header className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>{PROFILE.eyebrow}</span>
          </div>

          <h1 className="hero-title">{PROFILE.name}</h1>

          <p className="hero-role">{PROFILE.role}</p>

          <p className="hero-intro">{PROFILE.heroSummary}</p>

          <div className="hero-actions">
            <a href={PROFILE.cvUrl} download className="btn btn-primary">
              ↓ Download CV
            </a>
            <a href="#work" className="btn btn-secondary">
              Selected Work ↗
            </a>
          </div>
        </div>

        <div className="hero-stage">
          <div className="hero-wash-wisteria" aria-hidden="true" />
          <div className="hero-wash-sakura" aria-hidden="true" />
          <EnsoBrushBackdrop className="hero-enso-svg" />

          <div className="hero-portrait-wrap">
            <img
              src={PROFILE.portraitUrl}
              alt={PROFILE.portraitAlt}
              className="hero-portrait-img"
              width="633"
              height="960"
              fetchPriority="high"
            />
          </div>

          <WisteriaButterfly className="butterfly-float butterfly-float--top" />
          <WisteriaButterfly className="butterfly-float butterfly-float--bottom" />
        </div>
      </div>
    </header>
  );
}
