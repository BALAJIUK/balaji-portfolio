import React from 'react'
const projectsData = [
  {
    title: 'Wallet Payment App',
    tech: 'React, Java, Spring Boot, PostgreSQL, Bootstrap',
    desc: 'Add funds, wallet-to-wallet transfers, bill payments; forms, validation, transaction views.'
  },
  {
    title: 'ADDA_TAMM & CRM Operations',
    tech: 'React, Node.js, Camunda, Kibana, MySQL',
    desc: 'Built UI flows, integrated REST APIs, and monitored application health for a government services portal.'
  },
  {
    title: 'Shadow Governance App',
    tech: 'Angular, JSON Server, PostgreSQL, Bootstrap',
    desc: 'UI, analytics views, and Excel export for trainee task tracking.'
  }
]
export default function Projects(){
  return (
    <section id="projects" className="section">
      <h2>Selected Projects</h2>
      <div className="grid-2">
        {projectsData.map(p=>(
          <div className="card project" key={p.title}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div>
                <div style={{fontWeight:700}}>{p.title}</div>
                <div className="badge" style={{marginTop:6}}>{p.tech}</div>
              </div>
            </div>
            <p style={{color:'var(--muted)'}}>{p.desc}</p>
            <div style={{marginTop:'auto'}} className="row">
              <a className="btn" href="https://github.com/BALAJIUK" target="_blank" rel="noreferrer">View Code</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
