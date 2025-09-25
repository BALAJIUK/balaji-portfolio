import React from 'react'
const skillsList = [
  'JavaScript (ES6+)', 'React (Hooks, Context)', 'React Router', 'HTML5', 'CSS3', 'Bootstrap',
  'Node.js (basic)', 'REST APIs', 'SQL (MySQL, PostgreSQL)', 'Git', 'Kibana', 'Dynatrace', 'Agile / ITIL'
]
export default function Skills(){
  return (
    <section id="skills" className="section">
      <h2>Core Skills</h2>
      <div className="grid-2">
        <div className="card">
          <ul>
            {skillsList.slice(0, Math.ceil(skillsList.length/2)).map(s=> <li key={s} style={{margin:'8px 0'}}>{s}</li>)}
          </ul>
        </div>
        <div className="card">
          <ul>
            {skillsList.slice(Math.ceil(skillsList.length/2)).map(s=> <li key={s} style={{margin:'8px 0'}}>{s}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
