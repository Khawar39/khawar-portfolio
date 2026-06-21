# Personal Portfolio Website

This is my personal portfolio website built to showcase my frontend projects, skills, and contact information in a clean and professional way.

The main focus of this portfolio is my project work. I wanted the website to feel modern, simple, and polished without looking like a basic resume page.

## Live Demo

Live demo: [https://khawar-hussain.netlify.app/](https://khawar-hussain.netlify.app/)

## About

I am a Frontend / React Developer who enjoys building responsive, user-friendly web applications using React.js, JavaScript, and clean UI design.

This portfolio includes a collection of projects that show my practice with React components, state management, forms, APIs, localStorage, responsive layouts, and modern CSS.

## Tech Stack

- Vite
- React.js
- JavaScript
- CSS

## Features

- Modern responsive design
- Smooth scrolling navigation
- Hero section with profile image
- Project showcase section
- Desktop and mobile screenshots for each project
- Live demo links for projects
- Skills section
- Contact section with email and LinkedIn links
- Clean component-based React structure
- Project and skills data stored in separate files

## Projects Included

### React Task Manager
A task management app where users can add, edit, delete, complete, and filter daily tasks. It also uses localStorage to keep tasks saved after refresh.

### Weather Search App
A weather app that lets users search for current weather by city name. It displays temperature, humidity, condition, wind speed, and location details.

### Mini E-Commerce UI
A product listing interface with product cards, search, category filtering, sorting, cart interactions, and responsive layouts.

### Expense Tracker Dashboard
A dashboard for tracking income, expenses, balance totals, and transaction history with localStorage support.

### Quiz Application
An interactive quiz app with multiple-choice questions, answer feedback, score tracking, progress display, and a result screen.

### AI Prompt Assistant UI
A modern prompt assistant interface for improving prompts, copying results, and saving recent prompt history.

## Folder Structure

```txt
khawar-portfolio/
├── index.html
├── package.json
├── README.md
├── .gitignore
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── assets/
    │   ├── profile/
    │   └── projects/
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Hero.jsx
    │   ├── Projects.jsx
    │   ├── ProjectCard.jsx
    │   ├── Skills.jsx
    │   ├── Contact.jsx
    │   └── Footer.jsx
    └── data/
        ├── projects.js
        └── skills.js
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local development URL in the browser:

```txt
http://localhost:5173
```

## Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Updating Project Data

Project information is stored in:

```txt
src/data/projects.js
```

To update a project, edit the project title, description, tech stack, screenshots, or live demo link inside that file.

Example:

```js
liveLink: 'https://khawar-hussain.netlify.app/'
```

## Updating Images

Profile image:

```txt
src/assets/profile/khawar.webp
```

Project screenshots:

```txt
src/assets/projects/
```

If an image file name changes, the matching import should also be updated in:

```txt
src/data/projects.js
```

## Deployment

This project can be deployed easily on Netlify.

Netlify settings:

```txt
Build command: npm run build
Publish directory: dist
```

## Contact

Email: [khawarali180@gmail.com](mailto:khawarali180@gmail.com)

LinkedIn: [linkedin.com/in/khawar-hussain-k1234567](https://www.linkedin.com/in/khawar-hussain-k1234567/)

## Future Improvements

- Add GitHub links when available
- Add a downloadable resume
- Add project detail pages
- Add small animations
- Add dark mode
- Add more projects over time

## Author

Khawar Hussain

```txt
© 2026 Khawar Hussain. Built with React.js.
```
