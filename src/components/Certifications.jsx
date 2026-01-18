import React from 'react'
import '../styles/components/Certifications.css'

const Certifications = () => {
  const certifications = [
    { name: 'Java Course Certification', provider: 'CodeBuilders', year: '2023' },
    { name: 'HTML and MySQL Course Certification', provider: 'CodeBuilders', year: '2023' },
    { name: 'Software Testing Course Certification', provider: 'Green Technologies', year: '2025' },
    { name: 'CCNA Course Certification', provider: 'Dynamic Networking Institute', year: '2025' }
  ]

  return (
    <section id="certifications" className="certifications">
      <div className="container">
        <h2 className="section-title">Certifications Completed</h2>
        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <div key={index} className="certification-item">
              <h3>{cert.name}</h3>
              <p className="cert-provider">{cert.provider}</p>
              <p className="cert-year">{cert.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications


