/**
 * Centralized portfolio data synchronized with CV_Fika_Qoshdina.pdf.
 */

export const PROFILE = {
  name: 'Fika Qoshdina',
  shortName: 'FIKA',
  monogram: 'FQ',
  eyebrow: '01 — OPEN TO OPPORTUNITIES · CENTRAL JAVA',
  role: 'Informatics Engineering & Full-Stack Web Developer',
  heroSummary:
    'Telkom University Informatics Engineering graduate (3.89 GPA) crafting relational Django architectures, machine-learning-assisted learning tools, and thoughtful web experiences.',
  portraitUrl: '/profile.webp',
  portraitAlt: 'Portrait of Fika Qoshdina in black blazer',
  cvUrl: '/CV_Fika_Qoshdina.pdf',
};

export const NAV_LINKS = [
  { id: 'about', label: 'About', code: '02' },
  { id: 'work', label: 'Work', code: '03' },
  { id: 'skills', label: 'Skills', code: '04' },
  { id: 'journey', label: 'Journey', code: '05–06' },
  { id: 'certifications', label: 'Certificates', code: '07' },
  { id: 'contact', label: 'Contact', code: '08', isPill: true },
];

export const MARQUEE_ITEMS = [
  'OPEN TO OPPORTUNITIES',
  'FULL-STACK WEB DEVELOPER',
  'PYTHON & DJANGO',
  'INFORMATICS ENGINEERING',
  'RELATIONAL DATABASES',
];

export const ABOUT = {
  eyebrow: '02 — ABOUT ME',
  title: 'Crafting Reliable Software',
  paragraphs: [
    'Informatics Engineering fresh graduate with a 3.89 GPA and hands-on experience in full-stack web development across academic, MSIB independent study, and government internship projects.',
    'Experienced with Python, Django, SQL, HTML, CSS, and JavaScript for developing structured web features, designing relational database schemas, and preparing clear software documentation.',
    'Adaptable, detail-oriented, and motivated to keep strengthening backend engineering, data management, and user-centered design practices.',
  ],
  highlights: [
    { value: '3.89 / 4.00', label: 'B.Eng Informatics GPA · Telkom University' },
    { value: 'MSIB Batch 7', label: 'IDEAS LAB · Full-Stack Django & HCI' },
    { value: 'GEMASTIK 2024', label: 'UX Design Winner · Purwokerto Campus' },
  ],
};

export const PROJECTS = [
  {
    id: 'bimbaka',
    index: '01 / 03',
    title: 'Bimbaka',
    type: 'Educational Web Platform · Undergraduate Thesis',
    period: 'September 2025 – May 2026',
    image: '/bimbaka.webp',
    alt: 'Bimbaka interactive mathematics learning platform interface',
    summary:
      'Developed an interactive mathematics learning web application using Django (Python), HTML, CSS, JavaScript, and SQL.',
    highlights: [
      'Integrated a Decision Tree Machine Learning model using Joblib files to recommend learning materials for Grade 2 and Grade 3 students.',
      'Built material modules, interactive quizzes, learning outcome evaluations, and a teacher monitoring dashboard.',
    ],
    tags: ['Python', 'Django', 'Machine Learning', 'Joblib', 'SQL'],
    repoUrl: 'https://github.com/Fika-Fifrost/TA_Bimbaka.git',
  },
  {
    id: 'hiwriter',
    index: '02 / 03',
    title: 'Hiwriter',
    type: 'Content Management Platform · MSIB Independent Study',
    period: 'September 2024 – December 2024',
    image: '/hiwriter.webp',
    alt: 'Hiwriter blog and content management platform interface',
    summary:
      'Developed a fullstack web application using Django (Python) and SQL for the backend, paired with HTML, CSS, and JavaScript for frontend interactivity.',
    highlights: [
      'Designed a relational database architecture supporting dynamic articles, categories, tags, and comments.',
      'Integrated user account management (User Profile & Dashboard) complete with secure authentication.',
    ],
    tags: ['Django', 'Python', 'SQL', 'HTML/CSS/JS'],
    repoUrl: 'https://github.com/Fifrost/Hiwriter.git',
  },
  {
    id: 'freshwash',
    index: '03 / 03',
    title: 'FreshWash',
    type: 'Car Wash Reservation · Software Implementation & Testing',
    period: 'March 2025 – June 2025',
    image: '/freshwash.webp',
    alt: 'FreshWash car wash reservation landing page',
    summary:
      'Collaborated in a 3-member team to build a car wash reservation web application for the Software Implementation and Testing course.',
    highlights: [
      'Took ownership of backend development, implementing core system logic and reservation workflows.',
      'Prepared system requirements documentation and coordinated sprint progress using Trello.',
    ],
    tags: ['Backend', 'Python', 'Documentation', 'Trello'],
    repoUrl: 'https://github.com/malllzz/FreshWash.git',
  },
];

export const SKILLS = [
  {
    index: '01',
    title: 'Programming & Development',
    items: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript', 'MySQL', 'UI/UX'],
  },
  {
    index: '02',
    title: 'Tools & Platforms',
    items: ['VS Code', 'PyCharm', 'Git/GitHub', 'Postman', 'Trello', 'Microsoft Office'],
  },
  {
    index: '03',
    title: 'Soft Skills',
    items: ['Problem Solving', 'Analytical Thinking', 'Teamwork', 'Adaptability', 'Time Management'],
  },
  {
    index: '04',
    title: 'Languages',
    items: ['Bahasa Indonesia (Native)', 'English (Intermediate)'],
  },
];

export const EXPERIENCE = {
  kicker: '05 — Experience',
  period: 'July 2025 – August 2025',
  organization: 'Department of Communication and Informatics, Pekalongan Regency',
  role: 'Internship — E-Government Implementation Division',
  institutionAbout:
    'Dinas Komunikasi dan Informatika (Dinkominfo) Kabupaten Pekalongan is a regional government agency managing ICT infrastructure, Electronic-Based Government System (SPBE) governance, cybersecurity, public information services, and regional digital applications.',
  contributions: [
    'Analyzed the SPBE security architecture by comparing existing implementations against national and international standards.',
    'Conducted comparative studies on cybersecurity testing standards and frameworks including OWASP, NIST, PTES, and ISO/IEC 27001:2022.',
    'Drafted a gap analysis and strategic recommendation report as a reference for risk mitigation and SPBE security enhancement.',
  ],
};

export const EDUCATION = {
  kicker: '06 — Education',
  period: '2022 — 2026',
  organization: 'Telkom University',
  role: 'Bachelor of Informatics Engineering',
  highlights: [
    'Graduated with a Bachelor of Informatics Engineering degree and a 3.89 / 4.00 GPA.',
    'Completed MSIB Batch 7 Independent Study at the Center for Study and Development of Human-Computer Interaction (IDEAS LAB).',
    'Winner of GEMASTIK 2024 in User Experience (UX) Design at the Purwokerto Campus level.',
  ],
};

export const CERT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'development', label: 'Development & Data' },
  { id: 'general', label: 'Cloud & General' },
];

export const CERTIFICATIONS = [
  {
    id: 'excel-basic',
    date: 'August 2026',
    title: 'Microsoft Excel Basic',
    subtitle: 'Training Certificate',
    issuer: 'MySkill',
    category: 'general',
    kind: 'single',
    frontImg: '/excel-basic.jpg',
    frontAlt: 'Microsoft Excel Basic certificate from MySkill',
  },
  {
    id: 'aws-cloud',
    date: 'June 2025',
    title: 'AWS Academy Cloud Foundations',
    subtitle: 'AWS Academy Graduate',
    issuer: 'AWS Academy',
    category: 'general',
    kind: 'badge',
    frontImg: '/aws-badge.jpeg',
    frontAlt: 'AWS Academy Cloud Foundations digital badge',
    credentialUrl:
      'https://www.credly.com/badges/9addae8d-10b0-44b0-976e-dc1c48ee4f2b/linked_in_profile',
  },
  {
    id: 'ept-467',
    date: 'May 2025',
    title: 'English Proficiency Test (Score: 467)',
    subtitle: 'Language Proficiency Certificate',
    issuer: 'Telkom University Language Center',
    category: 'general',
    kind: 'flip',
    shape: 'landscape',
    frontImg: '/ept-cert-1.jpg',
    backImg: '/ept-cert-2.jpg',
    frontAlt: 'English Proficiency Test front certificate',
    backAlt: 'English Proficiency Test score breakdown transcript',
  },
  {
    id: 'se-python',
    date: 'February 2025',
    title: 'Software Engineer with Python',
    subtitle: 'Professional Qualification',
    issuer: 'SoftUni Indonesia',
    category: 'development',
    kind: 'flip',
    shape: 'portrait',
    frontImg: '/python-pro-1.jpg',
    backImg: '/python-pro-2.jpg',
    frontAlt: 'Software Engineer with Python front certificate',
    backAlt: 'Software Engineer with Python curriculum transcript',
  },
  {
    id: 'django-adv',
    date: 'February 2025',
    title: 'Django Advanced',
    subtitle: 'Course Certificate',
    issuer: 'SoftUni Indonesia',
    category: 'development',
    kind: 'flip',
    shape: 'portrait',
    frontImg: '/django-1.jpg',
    backImg: '/django-2.jpg',
    frontAlt: 'Django Advanced front certificate',
    backAlt: 'Django Advanced score transcript',
  },
  {
    id: 'postgresql',
    date: 'November 2024',
    title: 'PostgreSQL',
    subtitle: 'Course Certificate',
    issuer: 'SoftUni Indonesia',
    category: 'development',
    kind: 'flip',
    shape: 'portrait',
    frontImg: '/postgres-1.jpg',
    backImg: '/postgres-2.jpg',
    frontAlt: 'PostgreSQL front certificate',
    backAlt: 'PostgreSQL score transcript',
  },
  {
    id: 'python-adv',
    date: 'October 2024',
    title: 'Python Advanced',
    subtitle: 'Course Certificate',
    issuer: 'SoftUni Indonesia',
    category: 'development',
    kind: 'flip',
    shape: 'portrait',
    frontImg: '/python-adv-1.jpg',
    backImg: '/python-adv-2.jpg',
    frontAlt: 'Python Advanced front certificate',
    backAlt: 'Python Advanced score transcript',
  },
];

export const CONTACT = {
  eyebrow: '08 — GET IN TOUCH',
  title: "Let's work together.",
  description:
    'Open for full-time software engineering roles, internships, and collaborative web development projects — both on-site and remote.',
  links: [
    { label: 'Email ↗', href: 'mailto:qoshdinafika@gmail.com', external: false },
    {
      label: 'LinkedIn ↗',
      href: 'https://www.linkedin.com/in/fika-qoshdina-395448252',
      external: true,
    },
    { label: 'WhatsApp ↗', href: 'https://wa.me/6285601134059', external: true },
  ],
};
