import { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; 
import './App.css';

function FlipCertificate({ frontImg, backImg, shape = "portrait" }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className={`cert-flip-container ${shape} ${isFlipped ? 'flipped' : ''}`} 
      onClick={() => setIsFlipped(!isFlipped)}
      title="Click to flip the certificate"
    >
      <div className="cert-flipper">
        <div className="cert-front">
          <img src={frontImg} alt="Front Certificate" className="cert-img" />
        </div>
        <div className="cert-back">
          <img src={backImg} alt="Back Transcript" className="cert-img" />
        </div>
      </div>
    </div>
  );
}

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000, 
      once: true, 
      offset: 100,
    });
  }, []);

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
        <div className="hero-top" data-aos="fade-down">
          <span>01 — DEVELOPER</span>
          <span>PORTFOLIO 2026</span>
        </div>

        <h1 data-aos="zoom-in">FIKA</h1>

        <div className="hero-photo" data-aos="fade-up" data-aos-delay="200">
          <img src="/profile.png" alt="Fika" />
          <div className="hero-caption">
            <span>INFORMATICS</span>
            <span>ENGINEERING</span>
          </div>
          <div className="hero-year">2026</div>
        </div>

        <p className="hero-intro" data-aos="fade-up" data-aos-delay="400">
          Hi, I am <strong>Fika Qoshdina</strong>. An Informatics Engineering Fresh Graduate based in Central Java.
        </p>
      </header>

    {/* ================= MARQUEE ================= */}
      <div className="marquee">
        <div className="marquee-content">
          <span>✧ OPEN TO OPPORTUNITIES</span>
          <span>✧ TECH ENTHUSIAST</span>
          <span>✧ INFORMATICS ENGINEERING</span>
          <span>✧ OPEN TO OPPORTUNITIES</span>
          <span>✧ TECH ENTHUSIAST</span>
          <span>✧ INFORMATICS ENGINEERING</span>
        </div>
      </div>

      {/* ================= ABOUT ================= */}
      <section className="section about" id="about">
        <div className="section-heading" data-aos="fade-right">
          <span>02 — ABOUT ME</span>
          <h2>About Me</h2>
        </div>

        <div className="about-content">
          <div className="about-text" data-aos="fade-right" data-aos-delay="100">
            <p>
              Informatics Engineering fresh graduate with a 3.89 GPA, possessing a strong interest in web application development, requirements analysis, database management, and technology-based solution design. Experienced in building web platforms using Django and Python, and proficient in utilizing SQL, HTML, CSS, and JavaScript throughout the application development process.
            </p>
            <p>
              Equipped with strong analytical and problem-solving skills, detail-oriented, adaptable, and highly collaborative. Committed to continuously improving technical skills, learning new technologies, and delivering functional and impactful digital solutions.
            </p>
            
            <a href="/CV_Fika_Qoshdina.pdf" download className="cv-button">
              ↓ Download CV
            </a>
          </div>
        </div>
      </section>

      {/* ================= WORK ================= */}
      <section className="section work" id="work">
        <div className="section-heading" data-aos="fade-up">
          <span>03 — SELECTED WORK</span>
          <h2>Recent Work</h2>
        </div>
        <p className="section-description" data-aos="fade-up" data-aos-delay="100">
          A selection of projects I developed during my academic studies and independent development.
        </p>

        <article className="featured-project" data-aos="fade-up" data-aos-offset="200">
          <div className="project-image">
            <img src="/bimbaka.jpeg" alt="Bimbaka Project" className="project-img-real" />
          </div>
          <div className="project-info">
            <span className="project-number">01 / 03</span>
            <h3>Bimbaka</h3>
            <span className="project-type">EDUCATIONAL WEB PLATFORM (THESIS)</span>
            <p>
              Developed an interactive mathematics learning platform end-to-end. This system integrates a Machine Learning model (Decision Tree) to provide adaptive learning material recommendations, complete with interactive modules, quizzes, and an evaluation monitoring dashboard for teachers.
            </p>
            <div className="tags">
              <span>Python</span>
              <span>Django</span>
              <span>Machine Learning</span>
              <span>SQL</span>
            </div>
            <br />
            <a href="https://github.com/Fika-Fifrost/TA_Bimbaka.git" target="_blank" rel="noopener noreferrer" className="project-link">
              View Repository ↗
            </a>
          </div>
        </article>

        <article className="featured-project reverse" data-aos="fade-up" data-aos-offset="200">
          <div className="project-image">
            <img src="/hiwriter.png" alt="Hiwriter Project" className="project-img-real" />
          </div>
          <div className="project-info">
            <span className="project-number">02 / 03</span>
            <h3>Hiwriter</h3>
            <span className="project-type">CONTENT MANAGEMENT PLATFORM (MSIB)</span>
            <p>
              Designed a relational database architecture for a Fullstack Django-based web application. This platform supports dynamic content management such as articles, categories, and comments, equipped with a secure user authentication system and dashboard.
            </p>
            <div className="tags">
              <span>Django</span>
              <span>SQL</span>
              <span>HTML/CSS/JS</span>
            </div>
            <br />
            <a href="https://github.com/Fifrost/Hiwriter.git" target="_blank" rel="noopener noreferrer" className="project-link">
              View Repository ↗
            </a>
          </div>
        </article>

        <article className="featured-project" data-aos="fade-up" data-aos-offset="200">
          <div className="project-image">
            <img src="/freshwash.png" alt="FreshWash Project" className="project-img-real" />
          </div>
          <div className="project-info">
            <span className="project-number">03 / 03</span>
            <h3>FreshWash</h3>
            <span className="project-type">CAR WASH RESERVATION</span>
            <p>
              Collaborated within a team to build a car wash reservation website. Took full responsibility for backend logic development, drafting system requirements documentation, and monitoring the project timeline using Trello.
            </p>
            <div className="tags">
              <span>Backend</span>
              <span>Python</span>
              <span>Team Collaboration</span>
            </div>
            <br />
            <a href="https://github.com/malllzz/FreshWash.git" target="_blank" rel="noopener noreferrer" className="project-link">
              View Repository ↗
            </a>
          </div>
        </article>
      </section>

      {/* ================= SKILLS ================= */}
      <section className="section skills" id="skills">
        <div className="section-heading" data-aos="fade-right">
          <span>04 — WHAT I DO</span>
          <h2>My Skills</h2>
        </div>
        <p className="section-description" data-aos="fade-right" data-aos-delay="100">
          The technologies, tools, and expertise I utilize in software development and problem-solving.
        </p>

        <div className="skill-list" data-aos="fade-up" data-aos-delay="200">
          
          <div className="skill-row">
            <span>01</span>
            <div className="skill-info">
              <h3>Programming & Development</h3>
              <span className="skill-tech">Python, Django, HTML, CSS, JavaScript, MySQL, UI/UX</span>
            </div>
            
          </div>

          <div className="skill-row">
            <span>02</span>
            <div className="skill-info">
              <h3>Tools & Platforms</h3>
              <span className="skill-tech">VS Code, PyCharm, Git/GitHub, Postman, Trello, MS Office</span>
            </div>

          </div>

          <div className="skill-row">
            <span>03</span>
            <div className="skill-info">
              <h3>Soft Skills</h3>
              <span className="skill-tech">Problem Solving, Analytical Thinking, Teamwork, Adaptability</span>
            </div>

          </div>

          <div className="skill-row">
            <span>04</span>
            <div className="skill-info">
              <h3>Languages</h3>
              <span className="skill-tech">Bahasa Indonesia (Native), English (Intermediate)</span>
            </div>

          </div>

        </div>
      </section>

    {/* ================= EXPERIENCE ================= */}
      <section className="section education" id="experience">
        <div className="section-heading" data-aos="fade-up">
          <span>05 — EXPERIENCE</span>
          <h2>Experience</h2>
        </div>

        <div className="timeline">
          <div className="timeline-item" data-aos="fade-left" data-aos-delay="100">
            <span className="timeline-year">July 2025 – August 2025</span>
            <div>
              <h3>Department of Communication and Informatics, Pekalongan Regency</h3>
              <p>Internship – E-Government Implementation Division</p>
              
              {/* Deskripsi Instansi yang Baru */}
              <small style={{ display: 'block', marginTop: '15px', marginBottom: '15px', lineHeight: '1.7' }}>
                <strong>About the Institution:</strong> Dinas Komunikasi dan Informatika (Dinkominfo) Kabupaten Pekalongan is a regional government agency responsible for managing information and communication technology, Electronic-Based Government System (SPBE) governance, digital infrastructure, cybersecurity, public information services, and the development and management of regional digital applications. The institution supports the digital transformation of the Pekalongan Regency Government by providing reliable technology infrastructure and integrated digital services to improve the efficiency, security, transparency, and quality of public services.
              </small>
              
              {/* Label Kontribusi */}
              <strong style={{ fontSize: '0.75rem', color: 'var(--gray)' }}>Contributions:</strong>
              
              <ul className="timeline-bullets" style={{ marginTop: '5px' }}>
                <li>Analyzed vulnerabilities within the SPBE security architecture to proactively identify early-stage security gaps.</li>
                <li>Evaluated the security compliance of IT infrastructure and regional applications based on SNI ISO/IEC 27001:2022 standards and OWASP guidelines.</li>
                <li>Formulated strategic risk mitigation recommendations, including the proposed implementation of penetration testing and a centralized monitoring system (SIEM).</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= EDUCATION ================= */}
      <section className="section education" id="education">
        <div className="section-heading" data-aos="fade-up">
          <span>06 — EDUCATION</span>
          <h2>Education</h2>
        </div>

        <div className="timeline">
          <div className="timeline-item" data-aos="fade-left" data-aos-delay="100">
            <span className="timeline-year">2022 — 2026</span>
            <div>
              <h3>Telkom University</h3>
              <p>Bachelor of Informatics Engineering</p>
              
              <ul className="timeline-bullets">
                <li>Bachelor of Informatics Engineering with a 3.89/4.00 GPA.</li>
                <li>Participated in the MSIB Batch 7 Independent Study at the Center for Study and Development of Human-Computer Interaction (IDEAS LAB).</li>
                <li>Winner of the National Student Exhibition in Information and Communication Technology (GEMASTIK) 2024 in UX Design at the Purwokerto Campus level.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CERTIFICATIONS ================= */}
      <section className="section education" id="certifications">
        <div className="section-heading" data-aos="fade-up">
          <span>07 — ACHIEVEMENTS</span>
          <h2>Certifications</h2>
        </div>

        <div className="timeline">
          <div className="timeline-item" data-aos="fade-up">
            <span className="timeline-year">June 2025</span>
            <div className="timeline-content">
              <h3>AWS Academy Cloud Foundations</h3>
              <p>AWS Academy Graduate</p>
              <small>AWS Academy</small>
              <a href="https://www.credly.com/badges/9addae8d-10b0-44b0-976e-dc1c48ee4f2b/linked_in_profile" target="_blank" rel="noopener noreferrer">
                <img src="/aws-badge.jpeg" alt="AWS Badge" className="cert-img badge" />
              </a>
              <small style={{ marginTop: '8px', color: 'var(--gray)', fontSize: '0.5rem' }}>*Click the badge to view credentials</small>
            </div>
          </div>
          
          <div className="timeline-item" data-aos="fade-up">
            <span className="timeline-year">May 2025</span>
            <div className="timeline-content">
              <h3>English Proficiency Test (Score: 467)</h3>
              <p>Telkom University Language Center</p>
              <FlipCertificate frontImg="/ept-cert-1.jpg" backImg="/ept-cert-2.jpg" shape="landscape" />
              <small style={{ marginTop: '8px', color: 'var(--gray)', fontSize: '0.5rem' }}>*Click the image to view score details</small>
            </div>
          </div>

          <div className="timeline-item" data-aos="fade-up">
            <span className="timeline-year">August 2026</span>
            <div className="timeline-content">
              <h3>Microsoft Excel Basic</h3>
              <p>Training Certificate</p>
              <small>MySkill</small>
              
              <div className="cert-single-container">
                <img 
                  src="/excel-basic.jpg" 
                  alt="Microsoft Excel Basic Certificate MySkill" 
                  className="cert-single-img" 
                />
              </div>
            </div>
          </div>

          <div className="timeline-item" data-aos="fade-up">
            <span className="timeline-year">February 2025</span>
            <div className="timeline-content">
              <h3>Software Engineer with Python</h3>
              <p>Professional Qualification</p>
              <small>SoftUni Indonesia</small>
              <FlipCertificate frontImg="/python-pro-1.jpg" backImg="/python-pro-2.jpg" />
              <small style={{ marginTop: '8px', color: 'var(--gray)', fontSize: '0.5rem' }}>*Click the image to view score details</small>             
            </div>
          </div>

          <div className="timeline-item" data-aos="fade-up">
            <span className="timeline-year">February 2025</span>
            <div className="timeline-content">
              <h3>Django Advanced</h3>
              <p>SoftUni Indonesia</p>
              <FlipCertificate frontImg="/django-1.jpg" backImg="/django-2.jpg" />
              <small style={{ marginTop: '8px', color: 'var(--gray)', fontSize: '0.5rem' }}>*Click the image to view score details</small>
            </div>
          </div>
          
          <div className="timeline-item" data-aos="fade-up">
            <span className="timeline-year">November 2024</span>
            <div className="timeline-content">
              <h3>PostgreSQL</h3>
              <p>SoftUni Indonesia</p>
              <FlipCertificate frontImg="/postgres-1.jpg" backImg="/postgres-2.jpg" />
              <small style={{ marginTop: '8px', color: 'var(--gray)', fontSize: '0.5rem' }}>*Click the image to view score details</small>
            </div>
          </div>
          
          <div className="timeline-item" data-aos="fade-up">
            <span className="timeline-year">October 2024</span>
            <div className="timeline-content">
              <h3>Python Advanced</h3>
              <p>SoftUni Indonesia</p>
              <FlipCertificate frontImg="/python-adv-1.jpg" backImg="/python-adv-2.jpg" />
              <small style={{ marginTop: '8px', color: 'var(--gray)', fontSize: '0.5rem' }}>*Click the image to view score details</small>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="contact" id="contact">
        <div className="contact-inner" data-aos="zoom-in-up">
          <span>08 — GET IN TOUCH</span>
          <h2>Let's work<br />together.</h2>
          <p>
            Open for full-time roles, internships, and project collaborations, both on-site and remote.
          </p>
          
          <div className="contact-links">
            <a href="mailto:qoshdinafika@gmail.com" className="contact-button">
              Email ↗
            </a>
            <a 
              href="https://www.linkedin.com/in/fika-qoshdina-395448252" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="contact-button"
            >
              LinkedIn ↗
            </a>
            <a 
              href="https://wa.me/6285601134059" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="contact-button"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>

        <div className="footer-name" data-aos="fade-up" data-aos-delay="300">
          FIKA
        </div>
        <div className="footer-bottom">
          <span>© 2026 Fika Qoshdina</span>
          <span>Built with React</span>
        </div>
      </section>
    </div>
  );
}

export default App;