import { useEffect, useRef, useState } from 'react';

export function CertificateModal({ certificate, initialSide = 'front', onClose }) {
  const [side, setSide] = useState(initialSide);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const hasBack = Boolean(certificate.backImg);
  const activeImg = side === 'back' && hasBack ? certificate.backImg : certificate.frontImg;
  const activeAlt =
    side === 'back' && hasBack ? certificate.backAlt : certificate.frontAlt;

  return (
    <div
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="cert-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-modal-heading"
      >
        <div className="cert-modal-head">
          <div>
            <p className="cert-modal-sub">
              {certificate.date} · {certificate.issuer}
            </p>
            <h3 id="cert-modal-heading" className="cert-modal-title">
              {certificate.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="cert-modal-close"
            aria-label="Close certificate preview"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="cert-modal-body">
          {hasBack && (
            <div className="cert-modal-tabs" role="tablist" aria-label="Certificate side">
              <button
                type="button"
                role="tab"
                aria-selected={side === 'front'}
                className={`filter-pill ${side === 'front' ? 'is-active' : ''}`}
                onClick={() => setSide('front')}
              >
                Front Certificate
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={side === 'back'}
                className={`filter-pill ${side === 'back' ? 'is-active' : ''}`}
                onClick={() => setSide('back')}
              >
                Back Transcript
              </button>
            </div>
          )}

          <img src={activeImg} alt={activeAlt} className="cert-modal-img" />
        </div>
      </div>
    </div>
  );
}
