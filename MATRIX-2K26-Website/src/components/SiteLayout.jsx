import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { useSavedEvents } from './SavedEventsContext.jsx';
import SavedEventsTray from './SavedEventsTray.jsx';

const navigation = [
  ['Events', '/events'],
  ['Technical', '/technical'],
  ['Sports', '/sports'],
  ['Cultural', '/cultural'],
  ['Schedule', '/schedule']
];

export default function SiteLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { savedEvents } = useSavedEvents();

  useEffect(() => setMenuOpen(false), [location.pathname]);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <Link className="brand-lockup" to="/" aria-label="MATRIX 2K26 home">
          <img src="/miracle-seal.png" alt="Miracle Educational Society seal" width="42" height="42" />
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-word">MATRIX <small>2K26</small></span>
        </Link>
        <button className="mobile-menu-button" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>
        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} id="primary-navigation" aria-label="Main navigation">
          {navigation.map(([label, path]) => <NavLink key={path} to={path}>{label}</NavLink>)}
          <NavLink className="nav-saved" to="/register">My list <span>{savedEvents.length}</span></NavLink>
          <Link className="nav-register" to="/register">Register now <span aria-hidden="true">↗</span></Link>
        </nav>
      </header>

      <main id="main" className="route-view" key={location.pathname}>{children}</main>

      <footer className="site-footer">
        <div className="footer-topline"><span>MIRACLE GROUP OF INSTITUTIONS</span><span>BHOGAPURAM · 28—30 DEC 2026</span></div>
        <div className="footer-grid">
          <div className="footer-brand"><strong>MATRIX<small>2K26</small></strong><p>Three days. One campus.<br />Make a mark.</p></div>
          <div><h2>Find us</h2><p>Miracle City, Bhogapuram</p><a href="https://www.google.com/maps/search/?api=1&amp;query=Miracle+Educational+Society+Miracle+City+Bhogapuram" target="_blank" rel="noreferrer">Open map ↗</a></div>
          <div><h2>Talk to us</h2><a href="mailto:miraclematrix1.0@gmail.com">miraclematrix1.0@gmail.com</a><a href="tel:+919390226376">+91 93902266376</a><a href="tel:+919347987934">+91 9347987934</a></div>
          <div><h2>Follow</h2><a href="https://www.instagram.com/matrix2k26?evlk=MWMxZnBhaHFmbjF5Mw==" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.facebook.com/MiracleEducationalSociety" target="_blank" rel="noreferrer">Facebook ↗</a><a href="https://x.com/mrcl_miracle" target="_blank" rel="noreferrer">X ↗</a><a href="https://www.linkedin.com/school/miracleedugroup/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://miracle.edu.in/" target="_blank" rel="noopener noreferrer">Website ↗</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Miracle Group of Institutions</span><span>Made for MATRIX 2K26</span></div>
      </footer>
      <SavedEventsTray />
    </div>
  );
}
