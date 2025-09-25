import React from 'react'

export default function Contact(){
  return (
    <section id="contact" className="section">
      <h2>Contact</h2>
      <div className="card">
        <div style={{display:'flex',flexDirection:'column',gap:14}}>
          <div style={{fontSize:'20px', fontWeight:'800', color:'var(--accent)'}}>
            📧 Email: <span style={{color:'white'}}>balajiit006@gmail.com</span>
          </div>
          <div style={{fontSize:'20px', fontWeight:'800', color:'var(--accent2)'}}>
            📱 Phone: <span style={{color:'white'}}>9442200255</span>
          </div>
          <div style={{fontSize:'16px', fontWeight:'600', color:'var(--text-muted)'}}>
            📍 Location: Bengaluru, KA
          </div>
        </div>
      </div>
    </section>
  )
}
