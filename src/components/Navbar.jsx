import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { HankoSeal } from './SumiArtworks';

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!drawerOpen) return undefined;

    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  const closeDrawer = () => {
    setDrawerOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <header className="site-header">
        <nav className="container navbar" aria-label="Primary navigation">
          <a href="#home" className="nav-brand">
            <HankoSeal label={PROFILE.monogram} />
            <span className="nav-brand-name">{PROFILE.name}</span>
          </a>

          <div className="nav-links">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={link.isPill ? 'nav-contact-pill' : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            ref={triggerRef}
            type="button"
            className="mobile-menu-btn"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M3 5.5H17M3 10H17M3 14.5H12"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </nav>
      </header>

      {drawerOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeDrawer();
          }}
        >
          <aside
            id="mobile-nav-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="mobile-drawer-head">
              <div className="nav-brand">
                <HankoSeal label={PROFILE.monogram} size="sm" />
                <span className="nav-brand-name">{PROFILE.name}</span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="mobile-drawer-close"
                aria-label="Close navigation menu"
                onClick={closeDrawer}
              >
                ×
              </button>
            </div>

            <nav className="mobile-drawer-nav" aria-label="Mobile sections">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setDrawerOpen(false)}
                >
                  <span>{link.label}</span>
                  <span className="mobile-drawer-index">{link.code}</span>
                </a>
              ))}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
