import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="zx-footer">
      <div className="zx-footer-content">
        <div className="zx-footer-links">
          <Link to="/work">Work</Link>
          <Link to="/approach">Approach</Link>
          <Link to="/studio">Studio</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="zx-footer-copy">© {new Date().getFullYear()} Zentix. All rights reserved.</div>
      </div>
      <div className="zx-footer-mark" aria-hidden="true">Zentix</div>
    </footer>
  );
}
