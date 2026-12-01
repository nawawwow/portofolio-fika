import { MARQUEE_ITEMS } from '../data/portfolioData';

function MarqueeSequence({ prefix }) {
  return (
    <div className="marquee-track">
      {MARQUEE_ITEMS.map((item, idx) => (
        <span key={`${prefix}-${idx}`} className="marquee-item">
          <span className="marquee-dot" aria-hidden="true">
            ✧{' '}
          </span>
          {item}
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="marquee-strip" aria-label="Highlights">
      <MarqueeSequence prefix="a" />
      <div aria-hidden="true" style={{ display: 'flex' }}>
        <MarqueeSequence prefix="b" />
      </div>
    </div>
  );
}
