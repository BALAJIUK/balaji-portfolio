import React from 'react'
import { Link } from 'react-router-dom'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

export default function App(){
  return (
    <div className="container">
      <nav className="nav">
        <div className="brand">
          <div className="logo">BU</div>
          <div>
            <div style={{fontWeight:700}}>Balaji Udayakumar</div>
            <div style={{fontSize:12,color:'var(--muted)'}}>React.js Developer — Bengaluru</div>
          </div>
        </div>
        <div className="links">
          <a className="btn" href="#projects">Projects</a>
          <a className="btn" href="#experience">Experience</a>
          <a className="btn" href="#contact">Contact</a>
          <a className="btn primary" href="/Balaji_Udayakumar_ReactJS.pdf" download>Download Resume</a>
        </div>
      </nav>

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />

      <footer>
        © {new Date().getFullYear()} Balaji Udayakumar — Built with React
      </footer>
    </div>
  )
}
