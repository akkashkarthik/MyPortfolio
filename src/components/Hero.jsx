import React from 'react'
import '../styles/components/Hero.css'

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <h1 className="hero-name">Akkash Karthikeyan</h1>
        <p className="hero-title">Software Developer | QA Automation Engineer</p>
        <p className="hero-description">
          Passionate about building scalable, secure, and high-quality applications
          using modern frameworks and tools.
        </p>
        <div className="hero-buttons">
          <a href="#contact" className="btn btn-primary">Get In Touch</a>
          <a href="#projects" className="btn btn-secondary">View Projects</a>
        </div>
      </div>
    </section>
  )
}

export default Hero


