import React, { useState } from 'react';

const projectsData = [
  {
    id: 'wallet-app',
    title: 'Wallet Payment App',
    tech: ['React', 'Java', 'Spring Boot', 'PostgreSQL', 'Bootstrap'],
    description: 'Add funds, wallet-to-wallet transfers, bill payments; forms, validation, transaction views.',
    color: 'var(--accent)',
    features: [
      {
        text: 'Secure wallet-to-wallet transfers with real-time validation',
        icon: (
          <svg className="project-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2l10 5l-10 5l-10-5l10-5z"/>
            <path d="M22 10l-10 5l-10-5"/>
            <path d="M22 15l-10 5l-10-5"/>
          </svg>
        )
      },
      {
        text: 'Bill payment integration with multiple service providers',
        icon: (
          <svg className="project-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 4H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/>
            <line x1="1" y1="10" x2="23" y2="10"/>
          </svg>
        )
      }
    ]
  },
  {
    id: 'adda-tamm',
    title: 'ADDA_TAMM & CRM Operations',
    tech: ['React', 'Node.js', 'Camunda', 'Kibana', 'MySQL'],
    description: 'Built UI flows, integrated REST APIs, and monitored application health for a government services portal.',
    color: 'var(--accent2)',
    features: [
      {
        text: 'Process automation using Camunda workflow engine',
        icon: (
          <svg className="project-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2v4"/>
            <path d="M12 18v4"/>
            <path d="M4.93 4.93l2.83 2.83"/>
            <path d="M16.24 16.24l2.83 2.83"/>
            <path d="M2 12h4"/>
            <path d="M18 12h4"/>
          </svg>
        )
      },
      {
        text: 'Real-time monitoring with Kibana dashboards',
        icon: (
          <svg className="project-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
            <line x1="12" y1="12" x2="12" y2="8"/>
          </svg>
        )
      }
    ]
  },
  {
    id: 'shadow-gov',
    title: 'Shadow Governance App',
    tech: ['Angular', 'JSON Server', 'PostgreSQL', 'Bootstrap'],
    description: 'UI, analytics views, and Excel export for trainee task tracking.',
    color: 'var(--accent3)',
    features: [
      {
        text: 'Real-time analytics dashboard with data visualization',
        icon: (
          <svg className="project-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 3v18h18"/>
            <path d="M18 9l-5 5-2-2-4 4"/>
          </svg>
        )
      },
      {
        text: 'Automated Excel report generation and export',
        icon: (
          <svg className="project-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        )
      }
    ]
  }
];
export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="section">
      <h2>Selected Projects</h2>
      <div className="projects-grid">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className={"project-card " + (activeProject === project.id ? 'active' : '')}
            onMouseEnter={() => setActiveProject(project.id)}
            onMouseLeave={() => setActiveProject(null)}
            style={{ '--card-accent': project.color }}
          >
            <div className="project-header">
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
            </div>

            <div className="tech-stack">
              {project.tech.map((tech, index) => (
                <span key={index} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="project-features">
              {project.features.map((feature, index) => (
                <div key={index} className="feature-item">
                  <span className="feature-icon">{feature.icon}</span>
                  <span className="feature-text">{feature.text}</span>
                </div>
              ))}
            </div>

            <div className="project-links">
              <a
                className="view-project-btn"
                href="https://github.com/BALAJIUK"
                target="_blank"
                rel="noreferrer"
              >
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                </svg>
                View Code
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
