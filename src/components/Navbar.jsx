import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Cpu, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', hash: '#home' },
  { label: 'About', hash: '#about' },
  { label: 'Tasks', hash: '#tasks' },
  { label: 'Technologies', hash: '#technologies' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleSectionNav = (e, hash) => {
    e.preventDefault();
    setMobileOpen(false);

    if (location.pathname !== '/') {
      navigate('/' + hash);
      return;
    }

    const targetId = hash.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" aria-label="COGNIFY Home">
          <span className="brand-mark">
            <Cpu size={20} />
          </span>
          <span>COGNIFY</span>
        </Link>

        <nav aria-label="Primary Navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.hash}>
                <a
                  href={`/${item.hash}`}
                  className="nav-link"
                  onClick={(e) => handleSectionNav(e, item.hash)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a
            href="/#tasks"
            className="btn btn-primary btn-sm nav-cta-desktop"
            onClick={(e) => handleSectionNav(e, '#tasks')}
          >
            Explore Tasks
            <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            className="nav-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${mobileOpen ? 'mobile-menu--open' : ''}`}>
        <ul className="mobile-menu-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.hash}>
              <a
                href={`/${item.hash}`}
                className="mobile-menu-link"
                onClick={(e) => handleSectionNav(e, item.hash)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
