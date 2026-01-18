import React from 'react'
import '../styles/components/Contact.css'

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <h3>Mobile</h3>
              <a href="tel:+919345529844">+91-9345529844</a>
            </div>
            <div className="contact-item">
              <h3>Email</h3>
              <a href="mailto:akkashkarthik@gmail.com">akkashkarthik@gmail.com</a>
            </div>
            <div className="contact-item">
              <h3>Location</h3>
              <p>Puducherry, India</p>
            </div>
            <div className="contact-item">
              <h3>LinkedIn</h3>
              <a href="https://www.linkedin.com/in/akkashkarthik/" target="_blank" rel="noopener noreferrer">
                linkedin.com/in/akkashkarthik
              </a>
            </div>
            <div className="contact-item">
              <h3>GitHub</h3>
              <a href="https://github.com/akkashkarthik/githubproject" target="_blank" rel="noopener noreferrer">
                github.com/akkashkarthik
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact


