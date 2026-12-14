import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © {new Date().getFullYear()} COGNIFY — Interactive Frontend Development Showcase
        </p>
        <div className="footer-links">
          <Link to="/" className="footer-link">Home</Link>
          <Link to="/task/1" className="footer-link">Task 1</Link>
          <Link to="/task/2" className="footer-link">Task 2</Link>
          <Link to="/task/3" className="footer-link">Task 3</Link>
          <Link to="/task/4" className="footer-link">Task 4</Link>
          <Link to="/task/5" className="footer-link">Task 5</Link>
          <Link to="/task/6" className="footer-link">Task 6</Link>
        </div>
      </div>
    </footer>
  );
}
