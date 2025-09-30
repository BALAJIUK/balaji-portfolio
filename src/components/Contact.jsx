import React, { useState } from 'react'

export default function Contact(){
  const [activeCard, setActiveCard] = useState(null);

  const contactInfo = [
    {
      id: 'email',
      icon: (
        <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
      title: 'Email',
      value: 'balajiit006@gmail.com',
      action: 'mailto:balajiit006@gmail.com',
      color: 'var(--accent)'
    },
    {
      id: 'phone',
      icon: (
        <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
      title: 'Phone',
      value: '9442200255',
      action: 'tel:9442200255',
      color: 'var(--accent2)'
    },
    {
      id: 'location',
      icon: (
        <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      title: 'Location',
      value: 'Bengaluru, KA',
      color: 'var(--accent3)'
    },
    {
      id: 'linkedin',
      icon: (
        <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
      title: 'LinkedIn',
      value: 'Connect with me',
      action: 'https://www.linkedin.com/in/balajiUdayakumar',
      color: 'var(--accent4)'
    }
  ];

  const handleCardClick = (info) => {
    setActiveCard(info.id);
    if (info.action) {
      window.open(info.action, info.id === 'linkedin' ? '_blank' : '_self');
    }
    setTimeout(() => setActiveCard(null), 1000);
  };

  return (
    <section id="contact" className="section">
      <h2>Get in Touch</h2>
      <div className="contact-grid">
        {contactInfo.map((info) => (
          <div
            key={info.id}
            className={`contact-card ${activeCard === info.id ? 'active' : ''}`}
            style={{'--card-color': info.color}}
            onClick={() => handleCardClick(info)}
          >
            <div className="contact-card-content">
              <div className="contact-card-icon" style={{color: info.color}}>
                {info.icon}
              </div>
              <div className="contact-card-info">
                <h3>{info.title}</h3>
                <p>{info.value}</p>
              </div>
            </div>
            <div className="contact-card-shine"></div>
            {info.action && (
              <div className="contact-card-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
