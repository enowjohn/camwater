import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getReports, ISSUE_MAP } from '../data/store';

export default function Home() {
  const [reports, setReports] = useState([]);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const data = getReports();
    setReports(data);
    const target = data.length * 47; // simulated "people reached"
    let i = 0;
    const interval = setInterval(() => {
      i += Math.ceil(target / 40);
      if (i >= target) { i = target; clearInterval(interval); }
      setCounter(i);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const open = reports.filter(r => r.status === 'open').length;
  const inProgress = reports.filter(r => r.status === 'in-progress').length;
  const resolved = reports.filter(r => r.status === 'resolved').length;
  const topReports = [...reports].sort((a, b) => b.votes - a.votes).slice(0, 3);

  return (
    <div>
      {/* HERO */}
      <section className="section" style={{ paddingTop: 64 }}>
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Civic water &amp; sanitation tracker &mdash; Cameroon, 2026</span>
            <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', lineHeight: 1.08, margin: '18px 0 22px' }}>
              Every dry tap, broken pump and flooded street &mdash; <span style={{ color: 'var(--clay)' }}>mapped, reported, fixed.</span>
            </h1>
            <p style={{ fontSize: '1.08rem', color: 'var(--ink-soft)', maxWidth: 520, marginBottom: 30 }}>
              CamAqua lets anyone in Cameroon report water access and sanitation
              problems in their community, see what's happening nearby, and follow
              issues until they're resolved &mdash; turning everyday frustration into
              visible, trackable action.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link to="/report" className="btn btn-primary">Report a problem</Link>
              <Link to="/map" className="btn btn-outline">Explore the map</Link>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">{counter.toLocaleString()}</div>
                <div className="hero-stat-label">people represented by current reports</div>
              </div>
              <div>
                <div className="hero-stat-num">{reports.length}</div>
                <div className="hero-stat-label">community reports logged</div>
              </div>
              <div>
                <div className="hero-stat-num">10</div>
                <div className="hero-stat-label">regions covered</div>
              </div>
            </div>
          </div>

          {/* Signature element: live droplet ticker */}
          <div className="hero-visual" aria-hidden="false">
            <div className="droplet-board">
              <div className="droplet-board-head">
                <span className="tag tag-teal">Live community feed</span>
              </div>
              {topReports.map((r) => {
                const issue = ISSUE_MAP[r.type];
                return (
                  <div key={r.id} className="droplet-row">
                    <span className={`droplet-dot dot-${issue.color}`} />
                    <div className="droplet-body">
                      <p className="droplet-title">{r.title}</p>
                      <p className="droplet-meta">{r.town}, {r.region} region</p>
                    </div>
                    <div className="droplet-votes">
                      <span>{r.votes}</span>
                      <small>votes</small>
                    </div>
                  </div>
                );
              })}
              <Link to="/community" className="droplet-cta">See all community reports &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM CONTEXT */}
      <section className="section section-alt">
        <div className="container">
          <span className="eyebrow">Why this matters</span>
          <h2 style={{ fontSize: '2rem', margin: '12px 0 28px', maxWidth: 720 }}>
            Water and sanitation gaps are still one of Cameroon's most pressing
            day-to-day challenges
          </h2>
          <div className="grid-4">
            <StatCard num="26%" label="of Cameroonians lack access to clean drinking water" />
            <StatCard num="53%" label="lack access to basic sanitation facilities" />
            <StatCard num="2.9M" label="people projected to need humanitarian assistance in 2026" />
            <StatCard num="5.5%" label="of households still practice open defecation" />
          </div>
          <p style={{ marginTop: 28, color: 'var(--ink-soft)', maxWidth: 740 }}>
            These numbers come from official humanitarian and government data on
            Cameroon. Behind each one are real communities &mdash; in the Far North,
            North West, South West and beyond &mdash; waiting for repairs, new water
            points, or basic toilets. CamAqua won't fix infrastructure on its own,
            but it can make problems visible, organised, and impossible to ignore.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="container">
          <span className="eyebrow">How CamAqua works</span>
          <h2 style={{ fontSize: '2rem', margin: '12px 0 36px' }}>Three simple steps, real local impact</h2>
          <div className="grid-3">
            <StepCard step="01" title="Report what you see" text="Snap a quick description of a broken pump, dirty water source, or missing toilet block. Pin it to your town and region." />
            <StepCard step="02" title="Community backs it up" text="Neighbours upvote and confirm reports, helping prioritise the issues that affect the most people." />
            <StepCard step="03" title="Track progress openly" text="Every report moves through open, in progress and resolved &mdash; visible to everyone on the public dashboard." />
          </div>
        </div>
      </section>

      {/* STATUS OVERVIEW */}
      <section className="section section-dark">
        <div className="container">
          <span className="eyebrow" style={{ color: 'var(--amber)' }}>Right now on CamAqua</span>
          <h2 style={{ margin: '12px 0 30px', fontSize: '2rem' }}>A live snapshot of community-reported issues</h2>
          <div className="grid-3">
            <SnapshotCard num={open} label="Open issues" color="#F0997B" />
            <SnapshotCard num={inProgress} label="In progress" color="#FAC775" />
            <SnapshotCard num={resolved} label="Resolved" color="#97C459" />
          </div>
          <div style={{ marginTop: 32 }}>
            <Link to="/dashboard" className="btn" style={{ background: 'var(--sand-light)', color: 'var(--teal)' }}>
              Open full dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.1rem', marginBottom: 14 }}>Seen a problem in your community?</h2>
          <p style={{ color: 'var(--ink-soft)', maxWidth: 520, margin: '0 auto 28px' }}>
            It takes less than two minutes to report it &mdash; and every report helps
            build a clearer picture of where help is needed most.
          </p>
          <Link to="/report" className="btn btn-primary" style={{ padding: '15px 34px', fontSize: '1.02rem' }}>
            Start a report
          </Link>
        </div>
      </section>
    </div>
  );
}

function StatCard({ num, label }) {
  return (
    <div className="card" style={{ textAlign: 'left' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: 700, color: 'var(--teal)' }}>{num}</div>
      <p style={{ color: 'var(--ink-soft)', fontSize: '0.92rem', marginTop: 8 }}>{label}</p>
    </div>
  );
}

function StepCard({ step, title, text }) {
  return (
    <div className="card">
      <div className="eyebrow" style={{ marginBottom: 14 }}>{step}</div>
      <h3 style={{ fontSize: '1.2rem', marginBottom: 10 }}>{title}</h3>
      <p style={{ color: 'var(--ink-soft)', fontSize: '0.95rem' }}>{text}</p>
    </div>
  );
}

function SnapshotCard({ num, label, color }) {
  return (
    <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 'var(--radius)', padding: 28, border: '1px solid rgba(255,255,255,0.1)' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', fontWeight: 700, color }}>{num}</div>
      <p style={{ color: 'var(--sand)', opacity: 0.85, marginTop: 6 }}>{label}</p>
    </div>
  );
}
