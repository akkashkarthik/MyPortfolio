import React from 'react'
import '../styles/components/Projects.css'

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Academic Project</h2>
        
        <div className="project-item">
          <h3>Enhanced Digital Signature that ensures Authenticity and Confidentiality</h3>
          <div className="project-technologies">
            <span className="tech-tag">HTML</span>
            <span className="tech-tag">CSS</span>
            <span className="tech-tag">JavaScript</span>
            <span className="tech-tag">Node.js</span>
            <span className="tech-tag">React.js</span>
            <span className="tech-tag">MongoDB</span>
            <span className="tech-tag">Express.js</span>
            <span className="tech-tag">SHA-256</span>
          </div>
          
          <div className="project-features">
            <div className="feature">
              <h4>User Authentication & Identity Verification</h4>
              <p>
                The system securely authenticates users using credentials stored in MongoDB, ensuring that only authorized users can
                create or verify digital signatures. This helps establish authenticity of the sender.
              </p>
            </div>

            <div className="feature">
              <h4>Digital Signature Generation using SHA-256</h4>
              <p>
                When a document or message is submitted, a SHA-256 hashing algorithm generates a unique hash. This hash acts as a
                digital fingerprint, ensuring that even a small change in data alters the hash completely.
              </p>
            </div>

            <div className="feature">
              <h4>Confidential Data Transmission</h4>
              <p>
                The generated digital signature and data are securely transmitted through the Node.js and Express.js backend,
                preventing unauthorized access and ensuring confidentiality during communication.
              </p>
            </div>

            <div className="feature">
              <h4>Signature Verification & Integrity Check</h4>
              <p>
                On the receiver side, the system re-generates the hash using SHA-256 and compares it with the original hash. If both
                match, the data integrity and authenticity of the sender are confirmed.
              </p>
            </div>

            <div className="feature">
              <h4>Modern Web Interface with React.js</h4>
              <p>
                The frontend built using HTML, CSS, JavaScript, and React.js provides a responsive and user-friendly interface for
                uploading files, generating signatures, and verifying documents efficiently.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects


