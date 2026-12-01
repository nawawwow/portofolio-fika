export function FlipCertificate({
  title,
  frontImg,
  backImg,
  frontAlt,
  backAlt,
  shape = 'portrait',
  isFlipped,
  onToggleFlip,
}) {
  return (
    <button
      type="button"
      className={`cert-flip-btn ${shape} ${isFlipped ? 'is-flipped' : ''}`}
      onClick={onToggleFlip}
      aria-pressed={isFlipped}
      aria-label={`${title}: currently showing ${isFlipped ? 'back transcript' : 'front certificate'}. Activate to flip.`}
    >
      <div className="cert-flipper">
        <div className="cert-face">
          <img src={frontImg} alt={frontAlt} loading="lazy" />
        </div>
        <div className="cert-face cert-face--back">
          <img src={backImg} alt={backAlt} loading="lazy" />
        </div>
      </div>
    </button>
  );
}
