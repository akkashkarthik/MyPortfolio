import React from 'react'
import '../styles/components/ThemeToggle.css'

const ThemeToggle = ({ darkMode, toggleDarkMode }) => {
  return (
    <div className="theme-toggle-container">
      <label className="toggle-switch">
        <input
          type="checkbox"
          checked={darkMode}
          onChange={toggleDarkMode}
        />
        <span className="toggle-slider"></span>
      </label>
    </div>
  )
}

export default ThemeToggle


