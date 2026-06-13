import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>CamAqua</h4>
            <p style={{ opacity: 0.75, fontSize: '0.92rem', maxWidth: 280 }}>
              A community platform helping Cameroonians report water and sanitation
              problems, find nearby resources, and track local progress &mdash; together.
            </p>
          </div>
          <div className="footer-col">
            <h4>Platform</h4>
            <ul>
              <li><Link to="/report">Report an issue</Link></li>
              <li><Link to="/map">Regional map</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/community">Community board</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Resources</h4>
            <ul>
              <li><Link to="/resources">Water point directory</Link></li>
              <li><Link to="/resources">Hygiene guides</Link></li>
              <li><Link to="/about">About the project</Link></li>
              <li><a href="#" onClick={e => e.preventDefault()}>Volunteer with us</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Emergency contacts</h4>
            <ul>
              <li>National emergency: 112 / 117</li>
              <li>Cameroon Red Cross: 654 102 030</li>
              <li>CAMWATER hotline: 8200</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; 2026 CamAqua &mdash; built for communities across Cameroon</span>
          <span>A student / civic-tech demo project, not an official government service</span>
        </div>
      </div>
    </footer>
  );
}
