# Portfolio Website

A modern, responsive portfolio website built with React.js, HTML, CSS, and JavaScript. Features dark mode toggle and mobile-responsive design.

## Features

- ✨ Dark mode toggle in the top-right corner
- 📱 Fully responsive design for mobile and desktop
- 🎨 Modern and clean UI
- 🧭 Smooth scrolling navigation
- 📋 Complete portfolio sections:
  - Hero section
  - About/Career Objective
  - Education
  - Skills
  - Experience
  - Projects
  - Certifications
  - Contact Information

## Technologies Used

- React.js 18
- HTML5
- CSS3 (with CSS Variables for theming)
- JavaScript (ES6+)
- Vite (Build tool)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## Project Structure

```
My Portfolio/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ThemeToggle.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Education.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Certifications.jsx
│   │   └── Contact.jsx
│   └── styles/
│       ├── main.css
│       └── components/
│           ├── Navbar.css
│           ├── ThemeToggle.css
│           ├── Hero.css
│           ├── About.css
│           ├── Education.css
│           ├── Skills.css
│           ├── Experience.css
│           ├── Projects.css
│           ├── Certifications.css
│           └── Contact.css
└── README.md
```

## Dark Mode

The portfolio includes a dark mode toggle switch in the top-right corner. The theme preference is saved to localStorage and persists across page reloads.

## Responsive Design

The website is fully responsive and optimized for:
- Mobile devices (320px and up)
- Tablets (768px and up)
- Desktop screens (1200px and up)

## License

This project is open source and available under the MIT License.


