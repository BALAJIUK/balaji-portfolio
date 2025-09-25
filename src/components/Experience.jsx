import React from 'react'
export default function Experience(){
  return (
    <section id="experience" className="section">
      <h2>Experience</h2>
      <div className="grid-2">
        <div className="card">
          <div style={{fontWeight:700}}>Associate Consultant — Capgemini</div>
          <div style={{fontSize:13,color:'var(--muted)'}}>Apr 2021 – Present | Bengaluru, IN</div>
          <ul style={{marginTop:8,color:'var(--muted)'}}>
            <li>Develop and maintain reusable React components and views aligned to design systems and accessibility guidelines.</li>
            <li>Build responsive layouts and ensure cross-browser compatibility and performance.</li>
            <li>Integrate REST endpoints and optimize data rendering.</li>
            <li>Use Kibana and Dynatrace to triage production issues and deliver low-risk fixes.</li>
          </ul>
        </div>

        <div className="card">
          <div style={{fontWeight:700}}>Associate Software Engineer</div>
          <div style={{fontSize:13,color:'var(--muted)'}}>Dec 2019 – May 2020 | Coimbatore, IN</div>
          <ul style={{marginTop:8,color:'var(--muted)'}}>
            <li>Built interactive web pages with HTML, CSS, and JavaScript focusing on responsiveness and usability.</li>
            <li>Contributed to IoT integrations by connecting web UIs with device data.</li>
            <li>Supported debugging and troubleshooting across the stack.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
