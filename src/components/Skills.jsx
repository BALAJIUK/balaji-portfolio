import React, { useState } from 'react';

const skillsData = [
  {
    category: 'Frontend Development',
    color: 'var(--accent)',
    icon: (
      <svg className="skill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    ),
    skills: [
      { name: 'JavaScript (ES6+)', level: 90 },
      { name: 'React (Hooks, Context)', level: 85 },
      { name: 'HTML5 & CSS3', level: 90 },
      { name: 'Bootstrap', level: 85 },
      { name: 'React Router', level: 80 }
    ]
  },
  {
    category: 'Backend & Database',
    color: 'var(--accent2)',
    icon: (
      <svg className="skill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7"/>
        <path d="M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4"/>
        <path d="M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"/>
      </svg>
    ),
    skills: [
      { name: 'Node.js (basic)', level: 70 },
      { name: 'REST APIs', level: 85 },
      { name: 'SQL (MySQL, PostgreSQL)', level: 80 }
    ]
  },
  {
    category: 'DevOps & Tools',
    color: 'var(--accent3)',
    icon: (
      <svg className="skill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
    skills: [
      { name: 'Git & Version Control', level: 85 },
      { name: 'Kibana', level: 80 },
      { name: 'Dynatrace', level: 75 }
    ]
  },
  {
    category: 'Professional Skills',
    color: 'var(--accent4)',
    icon: (
      <svg className="skill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5"/>
        <path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    skills: [
      { name: 'Agile Methodology', level: 90 },
      { name: 'ITIL Framework', level: 85 },
      { name: 'Problem Solving', level: 90 }
    ]
  }
];
export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <section id="skills" className="section">
      <h2>Core Skills</h2>
      <div className="skills-grid">
        {skillsData.map((category) => (
          <div
            key={category.category}
            className={"skill-card " + (activeCategory === category.category ? 'active' : '')}
            onMouseEnter={() => setActiveCategory(category.category)}
            onMouseLeave={() => setActiveCategory(null)}
            style={{ "--card-accent": category.color }}
          >
            <div className="skill-card-header">
              <div className="skill-category-icon">
                {category.icon}
              </div>
              <h3>{category.category}</h3>
            </div>

            <div className="skills-list">
              {category.skills.map((skill) => (
                <div key={skill.name} className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                  </div>
                  <div className="skill-progress">
                    <div 
                      className="skill-progress-bar"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
