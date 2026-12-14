import { ArrowRight, Code2, Sparkles, Layers } from 'lucide-react';

const TECH_BADGES = ['HTML5', 'CSS3', 'JavaScript ES6+', 'React.js', 'Vite', 'REST API'];

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <Sparkles size={15} />
            <span>Cognify Frontend Developer Assignment</span>
          </div>

          <h1 className="hero-title">
            Building Interactive <span className="gradient-text">Digital Experiences</span>
          </h1>

          <p className="hero-subtitle">
            A Frontend Development Showcase exploring modern web technologies, responsive
            interfaces and interactive experiences.
          </p>

          <p className="hero-intro">
            Six practical frontend engineering tasks—from semantic HTML5 and inline CSS to
            responsive media queries, DOM interaction, live REST API integration, and
            client-side form validation—unified inside one cohesive application.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToSection('tasks')}
            >
              Explore Tasks
              <ArrowRight size={18} />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => scrollToSection('about')}
            >
              <Layers size={18} />
              View Project
            </button>
          </div>

          <div className="hero-tech-badges" aria-label="Core technologies">
            {TECH_BADGES.map((badge) => (
              <span key={badge} className="tech-pill">
                <Code2 size={13} />
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="code-window">
            <div className="code-window-header">
              <div className="window-dots">
                <span className="window-dot window-dot--red" />
                <span className="window-dot window-dot--amber" />
                <span className="window-dot window-dot--green" />
              </div>
              <span className="window-filename">cognify-showcase.js</span>
            </div>

            <pre className="code-window-body">
              <code>
                <span className="tok-purple">const</span>{' '}
                <span className="tok-blue">showcase</span> = {'{\n'}
                {'  '}brand: <span className="tok-green">'COGNIFY'</span>,{'\n'}
                {'  '}role: <span className="tok-green">'Frontend Developer'</span>,{'\n'}
                {'  '}modules: [{'\n'}
                {'    '}<span className="tok-amber">'HTML5 Structure'</span>,{'\n'}
                {'    '}<span className="tok-amber">'Inline & Responsive CSS'</span>,{'\n'}
                {'    '}<span className="tok-amber">'DOM Events & Fetch API'</span>,{'\n'}
                {'    '}<span className="tok-amber">'Client-Side Validation'</span>{'\n'}
                {'  '}],{'\n'}
                {'  '}<span className="tok-cyan">launch</span>: () =&gt;{' '}
                <span className="tok-green">'Interactive Ready'</span>{'\n'}
                {'};'}
              </code>
            </pre>

            <div className="hero-stat-strip">
              <div className="hero-stat">
                <div className="hero-stat-value">06</div>
                <div className="hero-stat-label">Live Tasks</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">100%</div>
                <div className="hero-stat-label">Native Web Core</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">REST</div>
                <div className="hero-stat-label">Live API Data</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
