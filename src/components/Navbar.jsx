import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/report', label: 'Report an issue' },
  { to: '/map', label: 'Regional map' },
  { to: '/resources', label: 'Resources' },
  { to: '/community', label: 'Community' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/about', label: 'About' },
  { to: '/author', label: 'Author' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <NavLink to="/" className="site-logo" onClick={() => setOpen(false)}>
          <span className="site-logo-mark"><img src='logo/logo.png'></img></span>
          <span className="site-logo-text">CamAqua</span>
        </NavLink>

        <nav className={`site-nav ${open ? 'is-open' : ''}`}>
          {LINKS.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `site-link ${isActive ? 'is-active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="site-burger"
          onClick={() => setOpen(o => !o)}
        >
          <span style={{ transform: open ? 'translateY(6px) rotate(45deg)' : 'none' }} />
          <span style={{ opacity: open ? 0 : 1 }} />
          <span style={{ transform: open ? 'translateY(-6px) rotate(-45deg)' : 'none' }} />
        </button>
      </div>
    </header>
  );
}
