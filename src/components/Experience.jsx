import React from 'react'
import '../styles/components/Experience.css'

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Total Experience</h2>
        
        <div className="experience-item">
          <div className="experience-header">
            <h3>Technical Editor</h3>
            <span className="experience-company">Lumina Datamatics - Puducherry, India</span>
            <span className="experience-duration">July 2024 - Present (1.5 years)</span>
          </div>
          <div className="experience-description">
            <p>
              I have 1.5 years of experience as a Technical Editor at Lumina Datamatics, where I work on preparing and validating client-ready
              documents using automated publishing tools.
            </p>
            <ul>
              <li>Clean unnecessary elements in Word documents, ensuring the content is structured correctly before processing.</li>
              <li>Upload cleaned documents into JXpress, an automated editing tool used to apply consistent styles for variables, sentences, fonts, punctuation, spacing, and layout based on predefined stylesheets.</li>
              <li>Manually verify whether all elements are correctly styled according to the stylesheet and publishing standards.</li>
              <li>Generate and validate HTML and XML files, identify errors, resolve issues within my scope, and escalate unresolved problems through the FirstHelp ticketing system.</li>
              <li>Submit the final validated document to the client, ensuring accuracy and compliance with publishing requirements.</li>
            </ul>
          </div>
        </div>

        <h2 className="section-title section-title-secondary">Internships</h2>

        <div className="experience-item">
          <div className="experience-header">
            <h3>Software Testing Intern</h3>
            <span className="experience-company">Green Technologies</span>
            <span className="experience-duration">June 2025 - November 2025 (6 months)</span>
          </div>
          <div className="experience-description">
            <p><strong>Project:</strong> Automation of User Login, Logout and Profile Management</p>
            <p><strong>Technologies:</strong> Java, Selenium, JUnit, TestNG, Cucumber</p>
            <ul>
              <li>Analyzed login, logout, and profile management functionalities and prepared test scenarios based on functional requirements.</li>
              <li>Automated user interactions using Selenium WebDriver with Java to simulate real user behavior in the browser.</li>
              <li>Used JUnit and TestNG frameworks to organize test cases, manage test execution, apply assertions for validation, and generate execution reports.</li>
              <li>Implemented Cucumber for BDD by writing feature files in Gherkin language (Given-When-Then), improving test readability and collaboration.</li>
              <li>Validated successful login, secure logout, and accurate profile updates, handled exceptions and synchronization issues.</li>
            </ul>
          </div>
        </div>

        <div className="experience-item">
          <div className="experience-header">
            <h3>Network Administration Intern</h3>
            <span className="experience-company">Dynamic Networking Institute</span>
            <span className="experience-duration">February 2025 - June 2025 (5 months)</span>
          </div>
          <div className="experience-description">
            <p><strong>Technologies:</strong> CCNA (Routers, Switches, OSI Model)</p>
            <ul>
              <li>Worked with Cisco Packet Tracer to design, configure, and troubleshoot network topologies.</li>
              <li>Configured routers and switches, assigned IP addressing, and implemented dynamic routing protocols (RIP, OSPF, EIGRP).</li>
              <li>Worked on VLAN configuration, inter-VLAN routing, static and dynamic routing, and basic network security configurations like ACLs.</li>
              <li>Understood how data packets travel across networks and how to resolve connectivity issues.</li>
            </ul>
          </div>
        </div>

        <div className="experience-item">
          <div className="experience-header">
            <h3>Backend Development Intern</h3>
            <span className="experience-company">Infotrixs</span>
            <span className="experience-duration">January 2024 (1 month)</span>
          </div>
          <div className="experience-description">
            <p><strong>Project:</strong> Employee Payroll System</p>
            <p><strong>Technologies:</strong> Java, MySQL, Spring Boot, REST API</p>
            <ul>
              <li>Developed a web-based system to manage employee salary details, attendance, deductions, and payroll-related processes.</li>
              <li>Built backend using Java with Spring Boot for structured and scalable architecture.</li>
              <li>Implemented REST APIs for CRUD operations (Create, Read, Update, Delete) for employee and payroll data.</li>
              <li>Gained practical experience in backend development, database handling, and building enterprise-level applications.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience


