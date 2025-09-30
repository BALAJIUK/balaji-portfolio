import React, { useState } from 'react'

export default function Experience() {
  const [activeCard, setActiveCard] = useState(null);

  const experiences = [
    {
      id: 'capgemini',
      role: 'Associate Consultant',
      company: 'Capgemini',
      period: 'Apr 2021 – Present',
      location: 'Bengaluru, IN',
      skills: ['React', 'REST APIs', 'Accessibility', 'Performance'],
      color: 'var(--accent)',
      responsibilities: [
        {
          text: 'Develop and maintain reusable React components and views aligned to design systems and accessibility guidelines.',
          icon: (
            <svg className="exp-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          )
        },
        {
          text: 'Build responsive layouts and ensure cross-browser compatibility and performance.',
          icon: (
            <svg className="exp-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
              <line x1="8" y1="21" x2="16" y2="21"/>
              <line x1="12" y1="17" x2="12" y2="21"/>
            </svg>
          )
        },
        {
          text: 'Integrate REST endpoints and optimize data rendering.',
          icon: (
            <svg className="exp-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 17l6-6-6-6"/>
              <path d="M12 19h8"/>
            </svg>
          )
        },
        {
          text: 'Use Kibana and Dynatrace to triage production issues and deliver low-risk fixes.',
          icon: (
            <svg className="exp-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
              <line x1="12" y1="12" x2="12" y2="8"/>
            </svg>
          )
        }
      ]
    },
    {
      id: 'previous',
      role: 'Associate Software Engineer',
      company: 'Previous Company',
      period: 'Dec 2019 – May 2020',
      location: 'Coimbatore, IN',
      skills: ['JavaScript', 'HTML/CSS', 'IoT', 'Web UI'],
      color: 'var(--accent2)',
      responsibilities: [
        {
          text: 'Built interactive web pages with HTML, CSS, and JavaScript focusing on responsiveness and usability.',
          icon: (
            <svg className="exp-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          )
        },
        {
          text: 'Contributed to IoT integrations by connecting web UIs with device data.',
          icon: (
            <svg className="exp-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 16l2 2 4-4"/>
              <path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/>
            </svg>
          )
        },
        {
          text: 'Supported debugging and troubleshooting across the stack.',
          icon: (
            <svg className="exp-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2v4"/>
              <path d="M12 18v4"/>
              <path d="M4.93 4.93l2.83 2.83"/>
              <path d="M16.24 16.24l2.83 2.83"/>
              <path d="M2 12h4"/>
              <path d="M18 12h4"/>
              <path d="M4.93 19.07l2.83-2.83"/>
              <path d="M16.24 7.76l2.83-2.83"/>
            </svg>
          )
        }
      ]
    }
  ];

  return (
    <section id="experience" className="section">
      <h2>Experience</h2>
      <div className="experience-grid">
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className={"experience-card" + (activeCard === exp.id ? " active" : "")}
            onMouseEnter={() => setActiveCard(exp.id)}
            onMouseLeave={() => setActiveCard(null)}
            style={{ "--card-accent": exp.color }}
          >
            <div className="experience-header">
              <div className="experience-title">
                <h3>{exp.role}</h3>
                <span className="company-name">— {exp.company}</span>
              </div>
              <div className="experience-period">
                <span className="period">{exp.period}</span>
                <span className="location">{exp.location}</span>
              </div>
            </div>

            <div className="skills-container">
              {exp.skills.map((skill, index) => (
                <span key={index} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>

            <ul className="responsibilities-list">
              {exp.responsibilities.map((resp, index) => (
                <li key={index} className="responsibility-item">
                  <span className="responsibility-icon">{resp.icon}</span>
                  <span className="responsibility-text">{resp.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
