export const TASKS = [
  {
    id: 1,
    number: '01',
    title: 'Basic HTML Page',
    difficulty: 'Beginner',
    description:
      'A semantic HTML5 document demonstrating proper document structure with head, body, title, headings, paragraphs, and accessible imagery.',
    technologies: ['HTML5', 'Semantic Markup', 'Accessibility'],
    entryUrl: '/tasks/task1/index.html',
    sourceFiles: [
      { label: 'index.html', path: '/tasks/task1/index.html', language: 'html' },
    ],
    requirements: [
      'Proper HTML5 document structure (<!DOCTYPE html>)',
      'HTML, <head>, and <body> elements',
      'Descriptive <title> element',
      'Semantic heading hierarchy (<h1> - <h3>)',
      'Structured paragraphs and readable text flow',
      'Image element with meaningful alt attribute',
    ],
  },
  {
    id: 2,
    number: '02',
    title: 'Styling with Inline CSS',
    difficulty: 'Beginner',
    description:
      'Direct element-level styling using actual inline style attributes to control typography, color palettes, backgrounds, and visual hierarchy.',
    technologies: ['HTML5', 'Inline CSS', 'Typography'],
    entryUrl: '/tasks/task2/index.html',
    sourceFiles: [
      { label: 'index.html', path: '/tasks/task2/index.html', language: 'html' },
    ],
    requirements: [
      'Apply actual inline CSS via style="..." attributes',
      'Modify font colors across multiple elements',
      'Adjust font sizes and typographic scale inline',
      'Customize element and section background colors',
      'Showcase multiple distinct inline styling examples',
      'Inspectable DOM attributes for evaluator verification',
    ],
  },
  {
    id: 3,
    number: '03',
    title: 'Responsive Design',
    difficulty: 'Intermediate',
    description:
      'An adaptive multi-column interface powered by an external stylesheet and real CSS media queries across desktop, tablet, and mobile viewports.',
    technologies: ['HTML5', 'CSS3', 'Media Queries', 'Flexbox & Grid'],
    entryUrl: '/tasks/task3/index.html',
    hasViewportControls: true,
    sourceFiles: [
      { label: 'index.html', path: '/tasks/task3/index.html', language: 'html' },
      { label: 'style.css', path: '/tasks/task3/style.css', language: 'css' },
    ],
    requirements: [
      'Separate external CSS file (style.css)',
      'Real CSS @media queries for breakpoints',
      'Adaptive layout for desktop, tablet, and mobile',
      'Readable typography and spacing on all screens',
      'Interactive viewport preview to demonstrate responsiveness',
    ],
  },
  {
    id: 4,
    number: '04',
    title: 'Interactive Button',
    difficulty: 'Intermediate',
    description:
      'Vanilla JavaScript DOM manipulation that dynamically updates the page background color, displays the active color state, and supports instant reset.',
    technologies: ['HTML5', 'CSS3', 'JavaScript ES6+', 'DOM API'],
    entryUrl: '/tasks/task4/index.html',
    sourceFiles: [
      { label: 'index.html', path: '/tasks/task4/index.html', language: 'html' },
      { label: 'style.css', path: '/tasks/task4/style.css', language: 'css' },
      { label: 'script.js', path: '/tasks/task4/script.js', language: 'javascript' },
    ],
    requirements: [
      'Working interactive HTML button controls',
      'Vanilla JavaScript event listeners changing background color',
      'Live display of the currently selected color name & hex code',
      'One-click Reset option restoring the default theme',
      'Accessible contrast and smooth color transitions',
    ],
  },
  {
    id: 5,
    number: '05',
    title: 'API Integration',
    difficulty: 'Advanced',
    description:
      'Live asynchronous data fetching from the JSONPlaceholder REST API with JSON parsing, loading skeletons, error handling, and refresh controls.',
    technologies: ['HTML5', 'CSS3', 'Fetch API', 'JSONPlaceholder'],
    entryUrl: '/tasks/task5/index.html',
    sourceFiles: [
      { label: 'index.html', path: '/tasks/task5/index.html', language: 'html' },
      { label: 'style.css', path: '/tasks/task5/style.css', language: 'css' },
      { label: 'script.js', path: '/tasks/task5/script.js', language: 'javascript' },
    ],
    requirements: [
      'Use native fetch() in JavaScript',
      'Retrieve live data from jsonplaceholder.typicode.com/posts',
      'Parse JSON response and render cards dynamically',
      'Visual loading state indicator during network requests',
      'Graceful error handling with retry support',
      'Interactive refresh button to re-fetch posts',
    ],
  },
  {
    id: 6,
    number: '06',
    title: 'Form Styling & Validation',
    difficulty: 'Intermediate',
    description:
      'A polished contact form with custom CSS styling and client-side JavaScript validation for required fields, email syntax, and instant feedback.',
    technologies: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Form Validation'],
    entryUrl: '/tasks/task6/index.html',
    sourceFiles: [
      { label: 'index.html', path: '/tasks/task6/index.html', language: 'html' },
      { label: 'style.css', path: '/tasks/task6/style.css', language: 'css' },
      { label: 'script.js', path: '/tasks/task6/script.js', language: 'javascript' },
    ],
    requirements: [
      'Clean, accessible form with Name, Email, and Message fields',
      'Proper <label> elements linked via for/id attributes',
      'Modern CSS styling with focus and error states',
      'Client-side JavaScript validation (no external submission)',
      'Email format validation and required-field checks',
      'Clear inline error messages and validated success state',
    ],
  },
];
