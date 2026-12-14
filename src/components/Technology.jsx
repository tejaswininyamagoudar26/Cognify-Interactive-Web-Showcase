import {
  FileCode2,
  Palette,
  Braces,
  Atom,
  Zap,
  Globe,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const TECHNOLOGIES = [
  {
    icon: FileCode2,
    name: 'HTML5',
    role: 'Semantic document structure, accessible landmarks, and native form controls.',
  },
  {
    icon: Palette,
    name: 'CSS3',
    role: 'Custom properties, Flexbox, Grid, media queries, and glassmorphism styling.',
  },
  {
    icon: Braces,
    name: 'JavaScript ES6+',
    role: 'DOM manipulation, event handling, async/await Fetch API, and validation.',
  },
  {
    icon: Atom,
    name: 'React.js',
    role: 'Component-driven architecture and client-side routing for the unified showcase.',
  },
  {
    icon: Zap,
    name: 'Vite',
    role: 'Fast local development server and optimized production bundling.',
  },
  {
    icon: Globe,
    name: 'JSONPlaceholder API',
    role: 'Public REST endpoint used to demonstrate live asynchronous data fetching.',
  },
  {
    icon: ShieldCheck,
    name: 'Client Validation',
    role: 'Zero-backend input verification with clear inline feedback states.',
  },
  {
    icon: Sparkles,
    name: 'Lucide & Fonts',
    role: 'Crisp vector iconography paired with Space Grotesk, Inter, and JetBrains Mono.',
  },
];

export default function Technology() {
  return (
    <section id="technologies" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Tech Stack</span>
          <h2 className="section-title">Technologies Powering This Showcase</h2>
          <p className="section-subtitle">
            Built with standard, beginner-friendly, production-ready web technologies—without
            heavy CSS frameworks or paid backend dependencies.
          </p>
        </div>

        <div className="tech-grid">
          {TECHNOLOGIES.map(({ icon: Icon, name, role }) => (
            <article key={name} className="glass-card tech-card">
              <div className="tech-card-head">
                <div className="tech-card-icon">
                  <Icon size={20} />
                </div>
                <h3 className="tech-card-name">{name}</h3>
              </div>
              <p className="tech-card-role">{role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
