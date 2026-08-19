import { useState } from 'react';
import './App.css';

// Perbarui komponen FlipCertificate agar mendukung "landscape" atau "portrait"
function FlipCertificate({ frontImg, backImg, shape = "portrait" }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className={`cert-flip-container ${shape} ${isFlipped ? 'flipped' : ''}`} 
      onClick={() => setIsFlipped(!isFlipped)}
      title="Klik untuk membalik sertifikat"
    >
      <div className="cert-flipper">
        <div className="cert-front">
          <img src={frontImg} alt="Sertifikat Depan" className="cert-img" />
        </div>
        <div className="cert-back">
          <img src={backImg} alt="Transkrip Belakang" className="cert-img" />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="portfolio">

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        <a href="#home" className="nav-logo">
          FQ
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#certifications">Certificates</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>


      {/* ================= HERO ================= */}
      <header className="hero" id="home">

        <div className="hero-top">
          <span>01 — DEVELOPER</span>
          <span>PORTFOLIO 2026</span>
        </div>

        <h1>FIKA</h1>

        <div className="hero-photo">
          <img
            src="/profile.png"
            alt="Fika"
          />

          <div className="hero-caption">
            <span>INFORMATICS</span>
            <span>ENGINEERING</span>
          </div>

          <div className="hero-year">
            2026
          </div>
        </div>

        <p className="hero-intro">
          Web Developer & Informatics Engineering Graduate based in Purwokerto.
        </p>

      </header>

      {/* ================= RUNNING TEXT ================= */}
      <div className="marquee">
        <div className="marquee-content">
          <span>✧ AVAILABLE FOR WORK</span>
          <span>✧ WEB DEVELOPER</span>
          <span>✧ UI / UX ENTHUSIAST</span>
          <span>✧ INFORMATICS ENGINEERING</span>
          <span>✧ AVAILABLE FOR WORK</span>
          <span>✧ WEB DEVELOPER</span>
          <span>✧ UI / UX ENTHUSIAST</span>
          <span>✧ INFORMATICS ENGINEERING</span>
        </div>
      </div>


      {/* ================= ABOUT ================= */}
      <section className="section about" id="about">

        <div className="section-heading">
          <span>02 — ABOUT ME</span>
          <h2>About Me</h2>
        </div>

        <div className="about-content">

          <div className="about-text">
            <p>
              Saya adalah Fresh Graduate Teknik Informatika dari
              Universitas Telkom dengan ketertarikan pada web development,
              UI/UX, dan pengembangan solusi digital.
            </p>

            <p>
              Saya terbiasa menggunakan Python, Django, HTML, CSS,
              JavaScript, dan database dalam membangun aplikasi web.
              Saya juga memiliki pengalaman mengembangkan project secara
              individu maupun dalam tim.
            </p>
          </div>

          <div className="about-stats">

            <div className="stat">
              <strong>3.89</strong>
              <span>IPK</span>
            </div>

            <div className="stat">
              <strong>3+</strong>
              <span>WEB PROJECTS</span>
            </div>

            <div className="stat">
              <strong>6+</strong>
              <span>CERTIFICATIONS</span>
            </div>

          </div>

        </div>

      </section>


      {/* ================= RECENT WORK ================= */}
      <section className="section work" id="work">

        <div className="section-heading">
          <span>03 — SELECTED WORK</span>
          <h2>Recent Work</h2>
        </div>

        <p className="section-description">
          Beberapa project yang pernah saya kerjakan selama masa
          perkuliahan dan pengembangan project.
        </p>


        {/* PROJECT 1 */}
        <article className="featured-project">

          <div className="project-image">
            <img 
              src="/bimbaka.jpeg" 
              alt="Bimbaka Project" 
              className="project-img-real" 
            />
          </div>

          <div className="project-info">

            <span className="project-number">
              01 / 03
            </span>

            <h3>Bimbaka</h3>

            <span className="project-type">
              EDUCATIONAL WEB PLATFORM
            </span>

            <p>
              Platform pembelajaran matematika interaktif untuk siswa
              sekolah dasar. Dikembangkan menggunakan sistem rekomendasi 
              materi belajar adaptif berbasis backend Django.
            </p>

            <div className="tags">
              <span>Python</span>
              <span>Django</span>
              <span>JavaScript</span>
              <span>Web Development</span>
            </div>
            
            <br />
            <a 
              href="https://github.com/Fika-Fifrost/TA_Bimbaka.git" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-link"
            >
              Lihat Repositori ↗
            </a>

          </div>

        </article>


        {/* PROJECT 2 */}
        <article className="featured-project reverse">

          <div className="project-image">
            <img 
              src="/hiwriter.png" 
              alt="Hiwriter Project" 
              className="project-img-real" 
            />
          </div>

          <div className="project-info">

            <span className="project-number">
              02 / 03
            </span>

            <h3>Hiwriter</h3>

            <span className="project-type">
              CONTENT MANAGEMENT PLATFORM
            </span>

            <p>
              Platform web untuk pengelolaan konten dinamis dengan
              sistem autentikasi pengguna dan pengelolaan database
              relasional.
            </p>

            <div className="tags">
              <span>Django</span>
              <span>Python</span>
              <span>MySQL</span>
              <span>Git</span>
            </div>

            <br />
            <a 
              href="https://github.com/Fifrost/Hiwriter.git" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-link"
            >
              Lihat Repositori ↗
            </a>

          </div>

        </article>


        {/* PROJECT 3 */}
        <article className="featured-project">

          <div className="project-image">
            <img 
              src="/freshwash.png" 
              alt="FreshWash Project" 
              className="project-img-real" 
            />
          </div>

          <div className="project-info">

            <span className="project-number">
              03 / 03
            </span>

            <h3>FreshWash</h3>

            <span className="project-type">
              CAR WASH RESERVATION
            </span>

            <p>
              Website reservasi pencucian mobil yang dikembangkan
              bersama tim. Saya bertanggung jawab pada bagian backend,
              kebutuhan sistem, dan pengelolaan project.
            </p>

            <div className="tags">
              <span>Backend</span>
              <span>Python</span>
              <span>Team Project</span>
            </div>

            <br />
            <a 
              href="https://github.com/malllzz/FreshWash.git" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-link"
            >
              Lihat Repositori ↗
            </a>

          </div>

        </article>

      </section>


      {/* ================= SKILLS ================= */}
      <section className="section skills" id="skills">

        <div className="section-heading">
          <span>04 — WHAT I DO</span>
          <h2>My Skills</h2>
        </div>

        <p className="section-description">
          Teknologi dan kemampuan yang saya gunakan dalam mengembangkan
          produk digital.
        </p>


        <div className="skill-list">

          <div className="skill-row">
            <span>01</span>
            <h3>Web Development</h3>
            <small>+</small>
          </div>

          <div className="skill-row">
            <span>02</span>
            <h3>Backend Development</h3>
            <small>+</small>
          </div>

          <div className="skill-row">
            <span>03</span>
            <h3>UI / UX Design</h3>
            <small>+</small>
          </div>

          <div className="skill-row">
            <span>04</span>
            <h3>Database Management</h3>
            <small>+</small>
          </div>

        </div>

      </section>


      {/* ================= EDUCATION ================= */}
      <section className="section education">

        <div className="section-heading">
          <span>05 — EXPERIENCE</span>
          <h2>Education & Experience</h2>
        </div>


        <div className="timeline">

          <div className="timeline-item">

            <span className="timeline-year">
              2022 — 2026
            </span>

            <div>
              <h3>Universitas Telkom</h3>

              <p>
                S1 Teknik Informatika
              </p>

              <small>
                Fokus pada software development, web development,
                database, dan UI/UX.
              </small>
            </div>

          </div>


          <div className="timeline-item">

            <span className="timeline-year">
              2025
            </span>

            <div>
              <h3>Dinas Kominfo Kabupaten Pekalongan</h3>

              <p>
                Kerja Praktik — E-Government
              </p>

              <small>
                Analisis kebutuhan dan pengkajian arsitektur keamanan
                SPBE.
              </small>
            </div>

          </div>


          <div className="timeline-item">

            <span className="timeline-year">
              2024
            </span>

            <div>
              <h3>IDEAS LAB — MSIB Batch 7</h3>

              <p>
                Studi Independen
              </p>

              <small>
                Pengembangan interaksi manusia dan komputer serta
                perancangan produk digital.
              </small>
            </div>

          </div>

        </div>

      </section>


      {/* ================= CERTIFICATIONS ================= */}
      <section className="section education" id="certifications">

        <div className="section-heading">
          <span>06 — ACHIEVEMENTS</span>
          <h2>Certifications</h2>
        </div>

        <div className="timeline">

          <div className="timeline-item">
            <span className="timeline-year">Juni 2025</span>
            <div className="timeline-content">
              <h3>AWS Academy Cloud Foundations</h3>
              <p>AWS Academy Graduate</p>
              <small>AWS Academy</small>
              <a 
                href="https://www.credly.com/badges/9addae8d-10b0-44b0-976e-dc1c48ee4f2b/linked_in_profile" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <img 
                  src="/aws-badge.jpeg" 
                  alt="AWS Badge" 
                  className="cert-img badge" 
                />
              </a>
              <small style={{ marginTop: '8px', color: 'var(--gray)', fontSize: '0.5rem' }}>
                *Klik badge untuk melihat kredensial
              </small>
            </div>
          </div>

          <div className="timeline-item">
            <span className="timeline-year">Mei 2025</span>
            <div className="timeline-content">
              <h3>English Proficiency Test (Skor: 467)</h3>
              <p>Telkom University Language Center</p>
              <FlipCertificate 
                frontImg="/ept-cert-1.jpg" 
                backImg="/ept-cert-2.jpg" 
                shape="landscape" 
              />
              <small style={{ marginTop: '8px', color: 'var(--gray)', fontSize: '0.5rem' }}>
                *Klik gambar untuk melihat rincian skor
              </small>
            </div>
          </div>

          <div className="timeline-item">
            <span className="timeline-year">Februari 2025</span>
            <div className="timeline-content">
              <h3>Software Engineer with Python</h3>
              <p>Professional Qualification</p>
              <small>SoftUni Indonesia</small>
              <FlipCertificate 
                frontImg="/python-pro-1.jpg" 
                backImg="/python-pro-2.jpg" 
              />
              <small style={{ marginTop: '8px', color: 'var(--gray)', fontSize: '0.5rem' }}>
                *Klik gambar untuk melihat transkrip nilai
              </small>
            </div>
          </div>

          <div className="timeline-item">
            <span className="timeline-year">Februari 2025</span>
            <div className="timeline-content">
              <h3>Django Advanced</h3>
              <p>SoftUni Indonesia</p>
              <FlipCertificate 
                frontImg="/django-1.jpg" 
                backImg="/django-2.jpg" 
              />
              <small style={{ marginTop: '8px', color: 'var(--gray)', fontSize: '0.5rem' }}>
                *Klik gambar untuk melihat transkrip nilai
              </small>
            </div>
          </div>
          
          <div className="timeline-item">
            <span className="timeline-year">November 2024</span>
            <div className="timeline-content">
              <h3>PostgreSQL</h3>
              <p>SoftUni Indonesia</p>
              <FlipCertificate 
                frontImg="/postgres-1.jpg" 
                backImg="/postgres-2.jpg" 
              />
              <small style={{ marginTop: '8px', color: 'var(--gray)', fontSize: '0.5rem' }}>
                *Klik gambar untuk melihat transkrip nilai
              </small>
            </div>
          </div>
          
          <div className="timeline-item">
            <span className="timeline-year">Oktober 2024</span>
            <div className="timeline-content">
              <h3>Python Advanced</h3>
              <p>SoftUni Indonesia</p>
              <FlipCertificate 
                frontImg="/python-adv-1.jpg" 
                backImg="/python-adv-2.jpg" 
              />
              <small style={{ marginTop: '8px', color: 'var(--gray)', fontSize: '0.5rem' }}>
                *Klik gambar untuk melihat transkrip nilai
              </small>
            </div>
          </div>

        </div>

      </section>


      {/* ================= CONTACT ================= */}
      <section className="contact" id="contact">

        <div className="contact-inner">

          <span>07 — GET IN TOUCH</span>

          <h2>
            Let's work
            <br />
            together.
          </h2>

          <p>
            Terbuka untuk kesempatan kerja, kolaborasi project,
            dan kesempatan lainnya di kantor maupun remote.
          </p>

          <a
            href="mailto:qoshdinafika@gmail.com"
            className="contact-button"
          >
            qoshdinafika@gmail.com →
          </a>

        </div>

        <div className="footer-name">
          FIKA
        </div>

        <div className="footer-bottom">
          <span>© 2026 Fika Qoshdina</span>
          <span>Built with React</span>
        </div>

      </section>

    </div>
  )
}

export default App