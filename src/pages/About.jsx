import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div>
      <div className="container section" style={{ maxWidth: 780 }}>
        <span className="eyebrow">About CamAqua</span>
        <h1 style={{ fontSize: '2.3rem', margin: '12px 0 18px' }}>Built to make local problems harder to ignore</h1>
        <p style={{ color: 'var(--ink-soft)', marginBottom: 18 }}>
          CamAqua is a civic-tech concept project focused on one of Cameroon's
          most persistent everyday challenges: access to clean water and basic
          sanitation. Despite the country's abundant water resources, millions
          of households still struggle with broken boreholes, contaminated
          sources, long walks to water points, and a lack of sanitation
          facilities &mdash; problems that disproportionately affect women,
          children, and rural communities in the Far North, North West, South
          West and other regions.
        </p>
        <p style={{ color: 'var(--ink-soft)', marginBottom: 18 }}>
          Government agencies, NGOs and donors often lack a clear, real-time
          picture of where the smaller, everyday problems are &mdash; the kind
          that don't make headlines but quietly affect health, school
          attendance, and household income. CamAqua's goal is simple: give
          ordinary residents a fast, mobile-friendly way to report what they
          see, and turn those scattered reports into an organised, public
          picture that decision-makers and volunteers can act on.
        </p>
        <p style={{ color: 'var(--ink-soft)', marginBottom: 18 }}>
          This version of CamAqua is a demonstration: reports are stored in
          your browser, so they're visible only to you. A full deployment
          would connect to a shared database, verified local coordinators,
          and partner organisations so reports reach the people best placed
          to respond.
        </p>

        <h2 style={{ fontSize: '1.5rem', margin: '40px 0 16px' }}>What we believe</h2>
        <div className="grid-3">
          <ValueCard title="Transparency" text="Every report and its status are visible to everyone &mdash; no closed systems, no hidden backlogs." />
          <ValueCard title="Community first" text="The people closest to a problem are best placed to describe it. We just make it easy to be heard." />
          <ValueCard title="Action over noise" text="Reports are organised by region and type so the people who can actually fix things can prioritise effectively." />
        </div>
      </div>

      <div className="section section-alt">
        <div className="container" style={{ maxWidth: 780 }}>
          <h2 style={{ fontSize: '1.6rem', marginBottom: 16 }}>Get involved</h2>
          <p style={{ color: 'var(--ink-soft)', marginBottom: 24 }}>
            Whether you're a resident, a student, a developer, or part of an
            organisation already working on water and sanitation in Cameroon,
            there are ways to contribute &mdash; from submitting reports to
            helping build out a real, shared version of this platform.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link to="/report" className="btn btn-primary">Submit your first report</Link>
            <Link to="/community" className="btn btn-outline">Browse the community board</Link>
          </div>
        </div>
      </div>

      <div className="container section">
        <h2 style={{ fontSize: '1.6rem', marginBottom: 16 }}>Sources &amp; further reading</h2>
        <p style={{ color: 'var(--ink-soft)', fontSize: '0.92rem', maxWidth: 700 }}>
          Statistics referenced across this site are drawn from UNICEF
          Cameroon's WASH programme reports, the OPEC Fund for International
          Development's water and sanitation analysis, and the 2025&ndash;2026
          Cameroon Crisis Response Plan. For the latest figures and ongoing
          humanitarian needs, see the UNICEF Cameroon and IOM crisis response
          websites.
        </p>
      </div>
    </div>
  );
}

function ValueCard({ title, text }) {
  return (
    <div className="card">
      <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>{title}</h3>
      <p style={{ color: 'var(--ink-soft)', fontSize: '0.92rem' }}>{text}</p>
    </div>
  );
}
