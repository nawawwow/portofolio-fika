import { useCallback, useState } from 'react';
import './App.css';
import { AboutSection } from './components/AboutSection';
import { CertificateModal } from './components/CertificateModal';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactFooter } from './components/ContactFooter';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Navbar } from './components/Navbar';
import { JourneySection } from './components/JourneySection';
import { SkillsSection } from './components/SkillsSection';
import { SumiDivider } from './components/SumiArtworks';
import { WorkSection } from './components/WorkSection';

function App() {
  const [modalState, setModalState] = useState(null);

  const handleInspectCertificate = useCallback((certificate, initialSide, restoreFocus) => {
    setModalState({ certificate, initialSide, restoreFocus });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalState((current) => {
      if (current?.restoreFocus) {
        requestAnimationFrame(() => current.restoreFocus());
      }
      return null;
    });
  }, []);

  return (
    <div className="portfolio-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Marquee />
        <AboutSection />
        <SumiDivider />
        <WorkSection />
        <SumiDivider />
        <SkillsSection />
        <SumiDivider />
        <JourneySection />
        <SumiDivider />
        <CertificationsSection onInspect={handleInspectCertificate} />
      </main>

      <ContactFooter />

      {modalState && (
        <CertificateModal
          key={modalState.certificate.id}
          certificate={modalState.certificate}
          initialSide={modalState.initialSide}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;
