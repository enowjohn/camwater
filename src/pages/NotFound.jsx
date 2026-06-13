import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container section" style={{ textAlign: 'center', maxWidth: 480 }}>
      <span className="eyebrow">404</span>
      <h1 style={{ fontSize: '2.2rem', margin: '12px 0 14px' }}>This page ran dry</h1>
      <p style={{ color: 'var(--ink-soft)', marginBottom: 28 }}>
        We couldn't find the page you were looking for. Let's get you back on track.
      </p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </div>
  );
}
