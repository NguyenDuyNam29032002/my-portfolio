import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  FileText,
  Globe,
  Mail,
  MapPin,
  Moon,
  Phone,
  Sun,
} from 'lucide-react'
import { profileData } from './data/profile'

const CURRENT_YEAR = new Date().getFullYear()

function App() {
  const [lang, setLang] = useState('en')
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('portfolio-theme')
      if (saved) return saved
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return 'light'
  })
  const [copiedKey, setCopiedKey] = useState(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const t = profileData[lang]

  const handleCopy = (key, value) => {
    navigator.clipboard.writeText(value)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 1800)
  }

  return (
    <div>
      {/* Sticky Minimal Header */}
      <header className="header">
        <div className="header-inner">
          <a href="#top" className="brand">
            ndnam.dev
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#skills">{t.nav.skills}</a>
            <a href="#experience">{t.nav.experience}</a>
            <a href="#projects">{t.nav.projects}</a>
            <a href="#education">{t.nav.education}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>

          <div className="header-controls">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setLang(lang === 'en' ? 'vi' : 'en')}
              title="Switch language / Đổi ngôn ngữ"
            >
              {lang === 'en' ? 'VI' : 'EN'}
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="container">
        {/* Hero */}
        <section className="hero">
          <div className="status-pill">
            <span className="status-dot" />
            <span>{t.hero.status}</span>
          </div>

          <h1 className="hero-name">{t.hero.name}</h1>
          <p className="hero-role">{t.hero.role}</p>
          <p className="hero-summary">{t.hero.summary}</p>

          <div className="hero-meta">
            <span className="meta-item">
              <MapPin size={14} />
              {t.hero.location}
            </span>
            <span className="meta-item">
              <Calendar size={14} />
              {t.hero.dob}
            </span>
            <span className="meta-item">
              <Mail size={14} />
              <a href={`mailto:${t.hero.email}`}>{t.hero.email}</a>
            </span>
            <span className="meta-item">
              <Phone size={14} />
              <a href={`tel:${t.hero.phone}`}>{t.hero.phone}</a>
            </span>
          </div>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              <Mail size={15} />
              {t.hero.ctaContact}
            </a>
            <a
              href="./Nguyen-Duy-Nam-CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <FileText size={15} />
              {t.hero.ctaCv}
            </a>
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="section">
          <div className="section-header">
            <h2 className="section-title">{t.sections.skills}</h2>
          </div>

          <div className="skills-list">
            {t.skills.map((group) => (
              <div key={group.category} className="skill-row">
                <div className="skill-category">{group.category}</div>
                <div className="skill-tags">
                  {group.items.map((skill) => (
                    <span key={skill} className="tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Work Experience */}
        <section id="experience" className="section">
          <div className="section-header">
            <h2 className="section-title">{t.sections.experience}</h2>
          </div>

          <div className="timeline">
            {t.experience.map((job) => (
              <article key={`${job.company}-${job.period}`} className="timeline-item">
                <div className="timeline-period">{job.period}</div>
                <div>
                  <h3 className="timeline-company">{job.company}</h3>
                  <div className="timeline-role">{job.role}</div>
                  <p className="timeline-desc">{job.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Key Projects */}
        <section id="projects" className="section">
          <div className="section-header">
            <h2 className="section-title">{t.sections.projects}</h2>
          </div>

          <div className="projects-grid">
            {t.projects.map((project) => (
              <article key={project.title} className="project-card">
                <div className="project-top">
                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    {project.subtitle && (
                      <div className="project-subtitle">{project.subtitle}</div>
                    )}
                  </div>
                  <span className="project-period">{project.period}</span>
                </div>

                <div className="project-meta">
                  <span>
                    <strong>{t.labels.client}:</strong> {project.client}
                  </span>
                  <span>
                    <strong>{t.labels.role}:</strong> {project.role}
                  </span>
                  <span>
                    <strong>{t.labels.team}:</strong> {project.teamSize}
                  </span>
                </div>

                <ul className="project-highlights">
                  {project.highlights.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>

                <div className="project-stack">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="section">
          <div className="section-header">
            <h2 className="section-title">{t.sections.education}</h2>
          </div>

          <div className="edu-list">
            {t.education.map((edu) => (
              <div key={edu.school} className="timeline-item">
                <div className="timeline-period">{edu.period}</div>
                <div>
                  <h3 className="timeline-company">{edu.school}</h3>
                  <div className="timeline-desc">{edu.degree}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="section-header">
            <h2 className="section-title">{t.sections.contact}</h2>
          </div>

          <p className="contact-note">{t.labels.contactNote}</p>

          <div className="contact-grid">
            <div className="contact-card">
              <a href={`mailto:${t.hero.email}`} className="contact-card-left">
                <Mail size={16} />
                <div>
                  <div className="contact-label">Email</div>
                  <div className="contact-value">{t.hero.email}</div>
                </div>
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy('email', t.hero.email)}
                title="Copy email"
              >
                {copiedKey === 'email' ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>

            <div className="contact-card">
              <a href={`tel:${t.hero.phone}`} className="contact-card-left">
                <Phone size={16} />
                <div>
                  <div className="contact-label">Phone</div>
                  <div className="contact-value">{t.hero.phone}</div>
                </div>
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy('phone', t.hero.phone)}
                title="Copy phone"
              >
                {copiedKey === 'phone' ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>

            <a
              href={t.hero.website}
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <div className="contact-card-left">
                <Globe size={16} />
                <div>
                  <div className="contact-label">Website / Portfolio</div>
                  <div className="contact-value">nguyenduynam29032002.github.io</div>
                </div>
              </div>
              <ArrowUpRight size={15} className="copy-btn" />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {CURRENT_YEAR} Nguyen Duy Nam</span>
        <span>Tay Mo, Hanoi, Vietnam</span>
      </footer>
    </div>
  )
}

export default App
