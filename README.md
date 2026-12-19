# Mohamed Basith K — Developer Portfolio

A modern, responsive personal portfolio website built with semantic HTML5, CSS3 (Custom Properties, Glassmorphism, Dark/Light Themes, Responsive Grid/Flexbox), and Vanilla JavaScript.

## Sections & Features
- **Home**:
  - Live availability indicator, animated typing roles, and profile card featuring portrait photo (`assets/profile.jpg`)
  - Interactive code profile terminal showcase and core tech highlights ticker
- **About Me**:
  - B.E. Electronics & Communication Engineering background (`CGPA 7.0/10`), Python Full Stack training, and both Frontend & Backend development focus
- **Skills**:
  - Filterable categories: *Languages* (Python, C#, SQL), *Front-End* (HTML5 & Semantic HTML, CSS3 & Responsive Design, JavaScript ES6+), *Concepts & Data* (OOP, API Consumption, Debugging, Pandas/NumPy/Matplotlib/Seaborn), and *Soft Skills*
- **Work Experience**:
  - **Software Development Intern** — Rajasri Systems and Solutions, Chennai (`Feb 2026 – May 2026`): EV Charging Slot Booking system, Office Supply Management System, Task Management System, and C# backend application logic
  - **Frontend Developer** — Dynamic Liquids: Responsive web UI development using HTML5, CSS3, and JavaScript (ES6+)
- **Projects**:
  - **EV Charging Slot Booking** (`C#`)
  - **Instagram Reach Analysis** (`Python`, `Pandas`, `NumPy`, `Matplotlib`, `Seaborn`)
  - Interactive **View Details** modal with project highlights and code previews
- **Education**:
  - B.E. – Electronics and Communication Engineering (Mount Zion College of Engineering and Technology, Anna University, `2021 – 2025`, CGPA `7.0/10`)
  - HSC (`2020 – 2021`, `85%`) and SSLC (`2018 – 2019`, `76%`) — Sri Venkateshwara Matriculation Higher Secondary School, Pudukkottai
- **Certifications**:
  - Python Full Stack Development — QSpiders
  - Python 101 for Data Science — Cognitive Class
  - SQL and Relational Databases 101 — Cognitive Class
- **Contact**:
  - Clickable Email (`mailto:mohamedbasithk2004@gmail.com`) with one-click copy, clickable Phone (`tel:9025280760`), clickable LinkedIn profile link (`target="_blank"`), Pudukkottai location/availability, and interactive Contact Form (`mailto:` draft generator)
- **Interactive Resume / CV Modal**:
  - Full CV view with phone contact and built-in **Print / Save as PDF** support (`window.print()`)
- **UI & Accessibility Polish**:
  - Subtle HTML5 Canvas constellation particles (respects `prefers-reduced-motion`)
  - Dark / Light theme toggle persisted in `localStorage`
  - Responsive mobile navigation drawer and active scroll-spy

## Directory Structure
```text
protfolio/
├── index.html           # Main semantic HTML5 markup
├── css/
│   └── style.css        # Theme variables, layout, responsive & print styles
├── js/
│   └── script.js        # Particles, theme toggle, filters, modals & form logic
├── assets/
│   └── profile.jpg      # Profile portrait image
└── README.md            # Project documentation
```

## How to Run Locally
Open `index.html` directly in your browser, use VS Code Live Server, or run a local HTTP server:
```bash
python -m http.server 3000
```
Then open `http://localhost:3000`.
