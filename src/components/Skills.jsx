import React from 'react'
import '../styles/components/Skills.css'

const Skills = () => {
  const skillCategories = {
    'Programming Languages': ['Java', 'Node.js'],
    'Front-End': ['J2EE', 'JSP', 'Servlet', 'HTML', 'CSS', 'JavaScript'],
    'Frameworks & Libraries': ['Spring Boot', 'TestNG', 'JUnit', 'Cucumber', 'React.js', 'Express.js'],
    'Database': ['MySQL', 'JDBC', 'MongoDB'],
    'Testing': ['Selenium', 'Test Case Design', 'Bug Tracking', 'Test Execution', 'Agile Methodology', 'SDLC', 'STLC'],
    'Version Control': ['Git', 'GitHub'],
    'Tools': ['Eclipse', 'Maven', 'Jira', 'Git', 'GitHub'],
    'OS Platform': ['Windows', 'OS Installation', 'BSOD', 'Safe Mode', 'Bios', 'Antivirus Updates', 'Task Manager'],
    'Networking': ['CCNA', 'Routers', 'Switches', 'OSI Model']
  }

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skill Sets</h2>
        <div className="skills-grid">
          {Object.entries(skillCategories).map(([category, items]) => (
            <div key={category} className="skill-category">
              <h3>{category}</h3>
              <div className="skill-items">
                {items.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills


