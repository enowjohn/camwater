import { Link } from 'react-router-dom';

export default function Author() {
  return (
    <div>
      <div className="container section" style={{ maxWidth: 780 }}>
        <span className="eyebrow">About the Author</span>
        <h1 style={{ fontSize: '2.3rem', margin: '12px 0 18px' }}>Enow John</h1>
        
        <div className="card" style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: '1.3rem', marginBottom: 12 }}>Contact Information</h2>
          <p style={{ color: 'var(--ink-soft)', marginBottom: 8 }}>
            <strong>Phone:</strong> +237652340197
          </p>
        </div>

        <h2 style={{ fontSize: '1.5rem', margin: '40px 0 16px' }}>My Story</h2>
        <p style={{ color: 'var(--ink-soft)', marginBottom: 18 }}>
          I am the creator and developer of CamAqua, a civic-tech platform designed to address water and sanitation challenges in Cameroon. This project was born out of a deep concern for the millions of Cameroonians who struggle daily with access to clean water and basic sanitation facilities.
        </p>
        <p style={{ color: 'var(--ink-soft)', marginBottom: 18 }}>
          Having witnessed firsthand the impact of broken boreholes, contaminated water sources, and the lack of proper sanitation infrastructure in communities across Cameroon, I felt compelled to create a solution. CamAqua represents my commitment to leveraging technology for social good and giving ordinary residents a voice in reporting and addressing these critical issues.
        </p>
        <p style={{ color: 'var(--ink-soft)', marginBottom: 18 }}>
          My vision is to bridge the gap between communities facing water challenges and the decision-makers, NGOs, and volunteers who can help. By providing a simple, mobile-friendly platform for reporting water and sanitation issues, I hope to create transparency and drive action where it's needed most.
        </p>
        <p style={{ color: 'var(--ink-soft)', marginBottom: 18 }}>
          This current version is a demonstration of what's possible. My goal is to expand CamAqua into a fully connected platform with shared databases, verified local coordinators, and partnerships with organisations working on water and sanitation across Cameroon.
        </p>

        <div style={{ marginTop: 32, padding: 24, backgroundColor: 'var(--bg-alt)', borderRadius: 8 }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: 12 }}>Get in Touch</h3>
          <p style={{ color: 'var(--ink-soft)', marginBottom: 16 }}>
            If you're interested in collaborating, contributing to the project, or learning more about CamAqua, I'd love to hear from you.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link to="/community" className="btn btn-primary">Join the Community</Link>
            <Link to="/report" className="btn btn-outline">Submit a Report</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
