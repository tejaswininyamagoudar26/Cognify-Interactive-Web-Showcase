import { Code2, Smartphone, MousePointerClick } from 'lucide-react';

const PILLARS = [
  {
    icon: Code2,
    title: 'Clean Code',
    description:
      'Semantic HTML5 structure, modular CSS architecture, and maintainable ES6+ JavaScript organized into clear, inspectable modules.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description:
      'Fluid grid layouts and real CSS media queries engineered to adapt seamlessly across desktop monitors, tablets, and mobile viewports.',
  },
  {
    icon: MousePointerClick,
    title: 'Interactive Experience',
    description:
      'Live DOM manipulation, asynchronous JSONPlaceholder API integration, loading states, and client-side form validation.',
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Project Overview</span>
          <h2 className="section-title">About This Project</h2>
          <p className="section-subtitle">
            This project demonstrates practical frontend development skills through semantic HTML,
            modern CSS, vanilla JavaScript, responsive design, live API integration, and client-side
            form validation—presented in one unified showcase.
          </p>
        </div>

        <div className="about-grid">
          {PILLARS.map(({ icon: Icon, title, description }) => (
            <article key={title} className="glass-card about-card">
              <div className="about-icon">
                <Icon size={24} />
              </div>
              <h3 className="about-card-title">{title}</h3>
              <p className="about-card-text">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
