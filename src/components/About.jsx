import React from 'react'
import '../styles/components/About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">Career Objective</h2>
        <div className="about-content">
          <p>
            To secure a challenging position as a Software Developer or QA Automation Engineer where I can apply my skills in
            Java, web technologies, and test automation.
          </p>
          <p>
            I aim to contribute to building scalable, secure, and high-quality applications using modern frameworks and tools.
            With strong knowledge of SDLC, STLC, and bug tracking, I strive to ensure reliable and efficient software delivery.
          </p>
          <p>
            My background in networking, operating systems, and system troubleshooting adds value to application stability and
            performance.
          </p>
          <p>
            I am eager to learn continuously, grow professionally, and contribute effectively to an innovative organization.
          </p>
          <div className="about-values">
            <h3>Values Offered</h3>
            <ul>
              <li>Good listener, quick learner, and perfectionist in carrying out any tasks with proper plan and steps.</li>
              <li>Have good interpersonal and problem-solving skills.</li>
              <li>Highly motivated in learning new technologies and exploring the same.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About


