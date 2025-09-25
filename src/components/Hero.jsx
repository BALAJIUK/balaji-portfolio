import React from 'react'

export default function Hero(){
  return (
    <section className="hero">
      <div className="card hero-left">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:12}}>
          <div>
            <div style={{fontSize:12,color:'var(--muted)'}}>Hi — I'm</div>
            <h1>Balaji Udayakumar</h1>
            <div className="subtitle">React.js Developer with 4+ years building responsive, accessible single-page applications.</div>
            <div className="stats" aria-hidden>
              <div className="stat"><strong>4+ yrs</strong><span style={{color:'var(--muted)'}}>Experience</span></div>
              <div className="stat"><strong>React</strong><span style={{color:'var(--muted)'}}>Hooks & Context</span></div>
              <div className="stat"><strong>REST</strong><span style={{color:'var(--muted)'}}>APIs</span></div>
            </div>
          </div>
        </div>

        <div style={{marginTop:16}}>
          <p style={{color:'var(--muted)'}}>I'm focused on shipping high-quality UI, collaborating with backend and QA, and improving velocity through code reviews and reusable components.</p>
        </div>
      </div>

      <aside className="card">
        <div className="resume-cta">
          <div style={{fontWeight:700}}>Get my resume</div>
          <p>Download a PDF version for interviewers or printing.</p>
          <a className="btn primary" href="/Balaji_Udayakumar_ReactJS.pdf" download>Download Resume</a>
          <div style={{fontSize:12,color:'var(--muted)',marginTop:8}}>Email: balajiit006@gmail.com<br/>Phone: 9442200255</div>
          <div style={{marginTop:8}} className="row">
            <a className="badge" href="https://www.linkedin.com/in/balajiUdayakumar" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="badge" href="https://github.com/BALAJIUK" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </aside>
    </section>
  )
}
