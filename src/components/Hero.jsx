import React from 'react'

export default function Hero(){
  return (
    <section className="hero">
      <div className="card hero-left">
        <div className="hero-content">
          <div className="hero-intro">
            <div className="greeting">
              <span className="hi-wave">👋</span>
              <span className="greeting-text">Hi — I'm</span>
            </div>
            <h1 className="hero-title">Balaji Udayakumar</h1>
            <div className="hero-subtitle">
              <span className="highlight">React.js Developer</span> with 4+ years building responsive, accessible single-page applications.
            </div>
            <div className="stats-container" aria-hidden>
              <div className="stat">
                <strong className="stat-number">4+ yrs</strong>
                <span className="stat-label">Experience</span>
              </div>
              <div className="stat">
                <strong className="stat-number">React</strong>
                <span className="stat-label">Hooks & Context</span>
              </div>
              <div className="stat">
                <strong className="stat-number">REST</strong>
                <span className="stat-label">APIs</span>
              </div>
            </div>
          </div>

          <div className="hero-description">
            <p>I'm focused on shipping high-quality UI, collaborating with backend and QA, and improving velocity through code reviews and reusable components.</p>
          </div>
        </div>
      </div>

      <aside className="card resume-card">
        <div className="resume-cta">
          <div className="resume-header">
            <div className="resume-title">Get my resume</div>
            <div className="resume-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="12" y1="18" x2="12" y2="12"></line>
                <line x1="8" y1="15" x2="16" y2="15"></line>
              </svg>
            </div>
          </div>
          <p className="resume-description">Download a PDF version for interviewers or printing.</p>
          <a className="btn primary resume-download" href="/Balaji_Udayakumar_ReactJS.pdf" download>
            <span>Download Resume</span>
            <svg className="download-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </a>
          <div className="contact-details">
            <div className="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <span>balajiit006@gmail.com</span>
            </div>
            <div className="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <span>9442200255</span>
            </div>
          </div>
          <div className="social-links">
            <a className="social-badge" href="https://www.linkedin.com/in/balajiUdayakumar" target="_blank" rel="noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
              <span>LinkedIn</span>
            </a>
            <a className="social-badge" href="https://github.com/BALAJIUK" target="_blank" rel="noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </aside>
    </section>
  )
}
