# COGNIFY — Interactive Frontend Development Showcase

A unified, modern frontend portfolio application built for the **Cognify Frontend Developer Assignment ("Interactive Website Development")**, showcasing **Task 1 through Task 6** in one cohesive React + Vite experience while preserving real, inspectable HTML5, CSS3, and vanilla JavaScript implementations for each task.

---

## Tech Stack

- **React.js** & **React Router** — Unified showcase shell, navigation, and dedicated task routes
- **Vite** — Fast local development server and production bundler
- **HTML5** — Semantic document structure and accessible form controls
- **CSS3** — Custom properties, Flexbox, CSS Grid, media queries, and glassmorphism UI (no Tailwind CSS)
- **JavaScript (ES6+)** — DOM manipulation, event handling, Fetch API, and client-side validation
- **Lucide React** & **Google Fonts** (`Space Grotesk`, `Inter`, `JetBrains Mono`)

---

## Project Structure

```text
Cognify-Interactive-Web-Showcase/
├── public/
│   └── tasks/
│       ├── task1/
│       │   ├── index.html             # Semantic HTML5 document
│       │   └── web-architecture.svg   # Local accessible diagram
│       ├── task2/
│       │   └── index.html             # Direct inline CSS styling examples
│       ├── task3/
│       │   ├── index.html             # Responsive layout demo
│       │   └── style.css              # External CSS with @media queries
│       ├── task4/
│       │   ├── index.html             # Interactive background switcher
│       │   ├── style.css
│       │   └── script.js              # Vanilla JS DOM event handlers
│       ├── task5/
│       │   ├── index.html             # API integration demo
│       │   ├── style.css
│       │   └── script.js              # fetch() + loading/error/refresh states
│       └── task6/
│           ├── index.html             # Styled contact form
│           ├── style.css
│           └── script.js              # Client-side JS validation
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskShowcase.jsx
│   │   ├── TaskWorkspace.jsx
│   │   └── Technology.jsx
│   ├── data/
│   │   └── tasks.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Task1.jsx
│   │   ├── Task2.jsx
│   │   ├── Task3.jsx
│   │   ├── Task4.jsx
│   │   ├── Task5.jsx
│   │   └── Task6.jsx
│   ├── styles/
│   │   ├── components.css
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Implemented Tasks (1–6)

| Task | Title | Difficulty | Core Technologies | Route |
| :--- | :--- | :--- | :--- | :--- |
| **01** | Basic HTML Page | Beginner | HTML5, Semantic Markup, `alt` Imagery | `/task/1` |
| **02** | Styling with Inline CSS | Beginner | HTML5, Inline `style="..."` Attributes | `/task/2` |
| **03** | Responsive Design | Intermediate | External `style.css`, CSS `@media` Queries | `/task/3` |
| **04** | Interactive Button | Intermediate | Vanilla JS DOM Events, Color State & Reset | `/task/4` |
| **05** | API Integration | Advanced | `fetch()`, JSONPlaceholder API, Loading & Error States | `/task/5` |
| **06** | Form Styling & Validation | Intermediate | Styled Form, Required & Email Regex Validation | `/task/6` |

Each task page includes:
- **Live Demonstration** running the actual HTML/CSS/JS implementation
- **Inspect Source** tab to view the underlying source files directly in the UI
- **Open Standalone** button to open the raw task page in a new browser tab
- **Responsive Viewport Switcher** (Desktop / Tablet / Mobile) on Task 3

---

## Installation & Execution

### Prerequisites
- **Node.js** (v18+ recommended)
- **npm** (included with Node.js)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173/`).

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```
