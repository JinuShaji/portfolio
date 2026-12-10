import React, { useState } from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    number: '01',
    name: 'Voxbay cloud telephony platform.',
    type: 'VOXBAY SOLUTIONS · CLOUD TELEPHONY',
    description:
      'A scalable cloud call management platform serving 6,000+ users. Built 20+ modules and features, real-time call monitoring, Redis caching, RabbitMQ workflows, and secure role-based access.',
    tags: ['Cloud Telephony', 'Node.js', 'React.js', 'Real-Time'],
    links: [{ label: 'Visit Voxbay', href: 'https://voxbay.com/' }],
    visual: 'telephony',
  },
  {
    number: '02',
    name: 'Hush Lush food delivery platform.',
    type: 'FOOD DELIVERY · IN PROGRESS · TESTING',
    description:
      'A food delivery platform I’m building as a trial project. It’s still in development and currently being used for testing; demo access is available on request.',
    tags: ['Food Delivery', 'In Progress', 'Testing'],
    links: [
      { label: 'Open Hush Lush demo', href: 'https://hush-lush-lyart.vercel.app/' },
      { label: 'Source code', href: 'https://github.com/JinuShaji/hush_lush' },
    ],
    visual: 'food',
  },
  {
    number: '03',
    name: 'Humaniti AI class quality analyzer.',
    type: 'AI · ONLINE EDUCATION',
    description:
      'An AI-powered application for assessing online class recordings, exploring what is said, how the class sounds, and what appears on screen.',
    tags: ['AI', 'Audio & Video', 'Education'],
    links: [
      { label: 'View Humaniti AI', href: 'https://classpulse-ai-2bm1.onrender.com/' },
      { label: 'Source code', href: 'https://github.com/JinuShaji/humaniti_ai' },
    ],
    visual: 'education',
  },
  {
    number: '04',
    name: 'ERP Management System.',
    type: 'ERP MANAGEMENT · TRIAL PROJECT',
    description:
      'A trial ERP management project with accounting workflows, a live frontend, and separate frontend and backend repositories.',
    tags: ['ERP Management', 'Trial Project', 'Full Stack'],
    links: [
      { label: 'Live frontend', href: 'https://erpfrontend-rosy.vercel.app/' },
      { label: 'Frontend source', href: 'https://github.com/JinuShaji/erp_frontend' },
      { label: 'Backend source', href: 'https://github.com/JinuShaji/erp_backend' },
    ],
    visual: 'erp',
  },
];

const skills = [
  'Node.js',
  'Express.js',
  'React.js',
  'Next.js',
  'JavaScript (ES6+)',
  'MongoDB',
  'MySQL',
  'Redis',
  'RabbitMQ',
  'Socket.IO',
  'WebSocket',
  'AWS',
  'Docker',
  'JWT',
  'OAuth',
  'GraphQL',
  'REST APIs',
  'Authentication',
  'Authorization & RBAC',
  'HTML & CSS',
  'Git',
];

const certifications = [
  {
    name: 'Web Development Fundamentals',
    issued: 'August 06, 2026',
    certificate: '/cert-web-development.pdf',
    verification: 'https://www.credly.com/badges/a3dd25e1-0395-4c06-bee1-c6cac370c2db',
  },
  {
    name: 'Cloud Computing Fundamentals',
    issued: 'August 05, 2026',
    certificate: '/cert-cloud-computing.pdf',
    verification: 'https://www.credly.com/badges/099befce-a9f4-4539-b99e-1c47c89e1a07',
  },
  {
    name: 'Getting Started with Generative AI',
    issued: 'August 03, 2026',
    certificate: '/cert-generative-ai.pdf',
    verification: 'https://www.credly.com/go/UfSv4pfC',
  },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? 'arrow-icon arrow-icon--diagonal' : 'arrow-icon'}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.75 10h12.5M10 3.75 16.25 10 10 16.25" />
    </svg>
  );
}

function ProjectArtwork({ variant }) {
  return (
    <div className={`project-art project-art--${variant}`} aria-hidden="true">
      {variant === 'telephony' && (
        <div className="telephony-preview">
          <div className="telephony-topline">
            <strong>VOXBAY</strong>
            <span>CLOUD TELEPHONY</span>
          </div>
          <div className="telephony-content">
            <span>BUSINESS COMMUNICATION</span>
            <div className="telephony-signal">
              <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
            </div>
            <div className="telephony-connected"><i /> CONNECTED THROUGH THE CLOUD</div>
          </div>
        </div>
      )}
      {variant === 'food' && (
        <div className="food-preview">
          <div className="food-preview-topline">
            <strong>HUSH LUSH</strong>
            <span>FOOD DELIVERY</span>
          </div>
          <div className="food-preview-content">
            <div className="food-preview-copy">
              <span>TRIAL PROJECT</span>
              <strong>IN DEVELOPMENT<br />& TESTING</strong>
            </div>
            <div className="food-plate">
              <i /><i /><i />
            </div>
          </div>
        </div>
      )}
      {variant === 'education' && (
        <div className="education-preview">
          <div className="education-preview-topline">
            <strong>HUMANITI AI</strong>
            <span>CLASS QUALITY</span>
          </div>
          <div className="education-preview-content">
            <span>ONLINE CLASS RECORDING</span>
            <strong>Look beyond<br />the words.</strong>
            <div className="education-signals">
              <i /><i /><i />
            </div>
            <div className="education-signal-labels">
              <span>CONTENT</span><span>AUDIO</span><span>SCREEN</span>
            </div>
          </div>
        </div>
      )}
      {variant === 'erp' && (
        <div className="erp-preview">
          <div className="erp-sidebar">
            <strong>EA</strong>
            <i /><i /><i /><i />
          </div>
          <div className="erp-content">
            <span className="erp-overline">ERP ACCOUNTS / TRIAL</span>
            <strong>Accounts overview</strong>
            <div className="erp-summary"><i /><i /><i /></div>
            <div className="erp-rows"><i /><i /><i /><i /></div>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Jinu Shaji, home" onClick={closeMenu}>
          <span className="wordmark-icon">J.</span>
          <span>Jinu Shaji</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'site-nav site-nav--open' : 'site-nav'} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#certifications" onClick={closeMenu}>Certifications</a>
          <a href="https://www.linkedin.com/in/shaji-jinu/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/JinuShaji/" target="_blank" rel="noreferrer">GitHub</a>
          <a href="/Jinu_Shaji_FullStack_MERN.pdf" download="Jinu_Shaji_FullStack_MERN.pdf" onClick={closeMenu}>Resume</a>
          <a className="nav-contact" href="mailto:jinushaji1208@gmail.com">
            Let’s talk <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero page-width" id="home">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="eyebrow"><span className="status-dot" /> 4.5 YEARS IN FULL-STACK DEVELOPMENT</p>
            <h1>
              Hello, I’m<br />
              <span className="hero-name">Jinu Shaji<span className="period">.</span></span>
            </h1>
            <p className="hero-intro">
              Full Stack / Node.js Developer building scalable web applications, secure APIs, optimized databases, and real-time communication systems.
            </p>
            <div className="hero-actions">
              <a className="button button--dark" href="#work">
                Explore my work <ArrowIcon />
              </a>
              <a className="quiet-link" href="/Jinu_Shaji_FullStack_MERN.pdf" download="Jinu_Shaji_FullStack_MERN.pdf">Download résumé</a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <span>BACKEND-FOCUSED · FULL-STACK PRACTICE</span>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            aria-label="Jinu Shaji monogram illustration"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
          >
            <div className="visual-topline"><span>INDEPENDENT DEVELOPER</span><span>JS—01</span></div>
            <div className="visual-grid" />
            <div className="orbit orbit--outer" />
            <div className="orbit orbit--inner" />
            <div className="portrait">
              <span className="portrait-glow" />
              <span className="portrait-initials">JS</span>
              <span className="portrait-caption">MADE OF IDEAS<br />& A LITTLE COFFEE</span>
            </div>
            <span className="visual-spark visual-spark--one">✳</span>
            <span className="visual-spark visual-spark--two">✳</span>
            <div className="visual-bottomline"><span>CREATIVE THINKING</span><span>GOOD CODE</span></div>
          </motion.div>
          <a className="scroll-cue" href="#work"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow">A FEW THINGS I’VE BEEN THINKING ABOUT</p>
                <h2>Selected <span>work.</span></h2>
              </div>
              <p className="section-aside">Cloud telephony, food delivery, AI class assessment,<br className="desktop-break" /> and an ERP accounts trial.</p>
            </div>

            <div className="project-grid">
              {projects.map((project) => (
                <motion.article
                  className="project-card"
                  key={project.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.55, delay: Number(project.number) * 0.05 }}
                >
                  <ProjectArtwork variant={project.visual} />
                  <div className="project-meta">
                    <span>{project.type}</span>
                    <span>{project.number}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="tag-list" aria-label="Project details">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  {project.links.length > 0 && (
                    <div className="project-links">
                      {project.links.map((link) => (
                        <a className="project-link" href={link.href} key={link.href} target="_blank" rel="noreferrer">
                          {link.label} <ArrowIcon diagonal />
                        </a>
                      ))}
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
            <p className="project-note">Project visuals are illustrative. Hush Lush is in development/testing; ERP includes live frontend and source-code links.</p>
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="page-width about-layout">
            <div className="about-label">
              <p className="eyebrow">A LITTLE ABOUT ME</p>
              <span className="about-number">01 <i /> 03</span>
            </div>
            <div className="about-copy">
              <h2>Curious by nature.<br /><span>Developer by choice.</span></h2>
              <p>
                I’m Jinu, a Full Stack Developer with 4.5 years of experience building scalable web applications using Node.js, Express.js, React.js, and Next.js. I develop RESTful APIs and integrate frontend and backend services across MySQL and MongoDB databases.
              </p>
              <p>
                I build real-time applications with WebSocket and Socket.IO, improve performance with Redis caching and RabbitMQ, and implement secure authentication with JWT and role-based access control. I work with Agile practices, Git, Docker, AWS, and CI/CD workflows.
              </p>
              <p>
                Education: Diploma in Computer Engineering from Government Polytechnic College, Pala (2018–2021), and Higher Secondary at NSS HSS, Anickadu (2018).
              </p>
              <a className="text-link" href="mailto:jinushaji1208@gmail.com">Let’s make something meaningful <ArrowIcon /></a>
            </div>
            <div className="about-stamp" aria-hidden="true">
              <span>THOUGHTFUL<br />BY DESIGN</span><i>✳</i><small>EST. ALWAYS LEARNING</small>
            </div>
          </div>
        </section>

        <section className="experience-section section-pad" id="experience">
          <div className="page-width experience-layout">
            <div className="experience-heading">
              <p className="eyebrow">MY EXPERIENCE</p>
              <h2>Where I’ve<br /><span>grown.</span></h2>
              <p className="experience-intro">From building my MERN foundations to delivering full-stack products at scale.</p>
            </div>
            <ol className="experience-list">
              <li className="experience-item experience-item--voxbay">
                <div>
                  <div className="experience-card-header">
                    <div>
                      <p className="experience-status">Previous Employment</p>
                      <h3>Full-Stack Developer</h3>
                      <p className="experience-company">Voxbay Solutions</p>
                    </div>
                    <span className="experience-date">June 2022 – May 2026</span>
                  </div>
                  <div className="experience-stats">
                    <div><strong>6,000+</strong><span>Users</span></div>
                    <div><strong>20+</strong><span>Modules</span></div>
                    <div><strong>65%</strong><span>Performance improvement</span></div>
                  </div>
                  <h4 className="experience-contributions-title">Key Responsibilities &amp; Achievements</h4>
                  <ul className="experience-contributions">
                    <li>Backend development using Node.js, Express.js, and REST APIs.</li>
                    <li>Improved application performance by approximately 65% using Redis caching and database optimization.</li>
                    <li>Developed 20+ modules for communication and call management.</li>
                    <li>Implemented real-time functionality using Socket.IO, WebSocket, and Asterisk AMI.</li>
                    <li>Optimized MySQL and MongoDB database queries and indexes.</li>
                    <li>Implemented RabbitMQ for asynchronous background processing.</li>
                    <li>Developed frontend features using React.js and Next.js.</li>
                    <li>Implemented JWT, OAuth, and role-based authentication.</li>
                  </ul>
                </div>
              </li>
              <li className="experience-item experience-item--internship">
                <div>
                  <div className="experience-card-header">
                    <div>
                      <p className="experience-status">Internship</p>
                      <h3>MERN Stack Intern</h3>
                      <p className="experience-company">Zion Technologies</p>
                    </div>
                    <span className="experience-date">October 2021 – May 2022</span>
                  </div>
                  <ul className="experience-contributions experience-internship">
                    <li>Developed responsive web applications using MongoDB, Express.js, React.js, and Node.js.</li>
                    <li>Assisted in developing and integrating RESTful APIs with frontend components.</li>
                    <li>Worked with MongoDB databases, including basic data management and CRUD operations.</li>
                    <li>Debugged application issues and supported feature development.</li>
                    <li>Collaborated with the development team to understand full-stack development workflows.</li>
                  </ul>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className="skills-section section-pad" id="skills">
          <div className="page-width skills-layout">
            <div>
              <p className="eyebrow">TOOLS OF THE TRADE</p>
              <h2>A good idea,<br /><span>built with care.</span></h2>
            </div>
            <div className="skills-content">
              <p>I like choosing the right tool for the job and keeping the experience clear from the first click to the last.</p>
              <ul className="skills-list">
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="certifications-section section-pad" id="certifications">
          <div className="page-width">
            <div className="certifications-heading">
              <div>
                <p className="eyebrow">CONTINUOUS LEARNING</p>
                <h2>IBM SkillsBuild<br /><span>certifications.</span></h2>
              </div>
              <p>Recognizing ongoing learning across web development, cloud computing, and generative AI.</p>
            </div>
            <div className="certifications-grid">
              {certifications.map((certification, index) => (
                <motion.article
                  className="certification-card"
                  key={certification.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <div className="certification-mark" aria-hidden="true">IBM</div>
                  <p className="certification-provider">IBM SKILLSBUILD</p>
                  <h3>{certification.name}</h3>
                  <p className="certification-issued">Issued {certification.issued}</p>
                  <div className="certification-links">
                    <a href={certification.certificate} target="_blank" rel="noreferrer">
                      View certificate <ArrowIcon diagonal />
                    </a>
                    <a href={certification.verification} target="_blank" rel="noreferrer">
                      Verify <ArrowIcon diagonal />
                    </a>
                  </div>
                  <span className="certification-seal" aria-hidden="true">✳</span>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="page-width contact-inner">
            <p className="eyebrow">HAVE A GOOD ONE IN MIND?</p>
            <h2>Let’s build<br /><span>what’s next.</span></h2>
            <p className="contact-copy">Have a project, an opportunity, or just want to say hello? My inbox is open.</p>
            <a
              className="button button--light"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=jinushaji1208%40gmail.com"
              target="_blank"
              rel="noreferrer"
            >
              Say hello <ArrowIcon diagonal />
            </a>
            <span className="contact-decoration" aria-hidden="true">✳</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <a className="wordmark footer-wordmark" href="#home">
            <span className="wordmark-icon">J.</span><span>Jinu Shaji</span>
          </a>
          <span>Designed with intention. Built with care.</span>
          <a
            className="linkedin-link"
            href="https://www.linkedin.com/in/shaji-jinu/"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Jinu Shaji on LinkedIn"
          >
            LinkedIn <ArrowIcon diagonal />
          </a>
          <a
            className="linkedin-link"
            href="https://github.com/JinuShaji/"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Jinu Shaji on GitHub"
          >
            GitHub <ArrowIcon diagonal />
          </a>
          <a className="back-top" href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </>
  );
}

export default App;
