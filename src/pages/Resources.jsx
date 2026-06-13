const WATER_TIPS = [
  {
    title: 'Treat unsafe water before drinking',
    text: 'Boil water for at least 1 minute, or use water treatment tablets/chlorine drops if boiling isn\u2019t possible. Let treated water stand for 30 minutes before drinking.',
  },
  {
    title: 'Store water safely',
    text: 'Use clean, covered containers with a narrow opening or tap to prevent hands and dirty utensils from contaminating stored water.',
  },
  {
    title: 'Protect wells and boreholes',
    text: 'Keep latrines and animal pens at least 30 metres from wells. Build a raised platform around the well head to stop runoff from flowing back in.',
  },
  {
    title: 'Handwashing reduces disease',
    text: 'Washing hands with soap at key moments \u2014 after using the toilet, before cooking, before eating \u2014 cuts diarrhoeal disease risk significantly.',
  },
];

const ORG_DIRECTORY = [
  { name: 'CAMWATER', role: 'National urban water utility \u2014 report broken pipes, billing issues, and supply outages in cities.', contact: 'Hotline: 8200' },
  { name: 'Cameroon Red Cross Society', role: 'Emergency response, WASH kits, and community health outreach across all regions.', contact: '654 102 030' },
  { name: 'UNICEF Cameroon WASH programme', role: 'Supports boreholes, school sanitation and hygiene promotion, especially in the Far North, North West and South West.', contact: 'unicef.org/cameroon' },
  { name: 'Local council (Mairie)', role: 'First point of contact for community infrastructure requests \u2014 visit your council office or local representative.', contact: 'Varies by commune' },
  { name: 'PNDP (National Community-Driven Development Programme)', role: 'Funds rural water points and sanitation infrastructure projects.', contact: 'pndp.org' },
];

const FAQS = [
  {
    q: 'Will reporting an issue here get it fixed immediately?',
    a: 'Not on its own \u2014 CamAqua is a community visibility and tracking tool. It organises reports so volunteers, NGOs, journalists and local authorities can see where problems are concentrated and prioritise responses.',
  },
  {
    q: 'Is my personal information shared publicly?',
    a: 'No. You can report anonymously, and even when you add your name, only your first name and initial are shown publicly.',
  },
  {
    q: 'What should I do in a health emergency related to water?',
    a: 'Contact the national emergency line (112/117) or your nearest health centre immediately. CamAqua is not an emergency response service.',
  },
  {
    q: 'Can organisations use the dashboard data?',
    a: 'Yes \u2014 the dashboard is public and designed so NGOs, students, journalists and local officials can use the data to support funding requests and planning.',
  },
];

export default function Resources() {
  return (
    <div className="container section">
      <span className="eyebrow">Resources</span>
      <h1 style={{ fontSize: '2.3rem', margin: '12px 0 10px' }}>Practical guidance and who to contact</h1>
      <p style={{ color: 'var(--ink-soft)', maxWidth: 620, marginBottom: 40 }}>
        While reports are being addressed, here's what you can do right now to
        protect your household, plus a directory of organisations working on
        water and sanitation across Cameroon.
      </p>

      <h2 style={{ fontSize: '1.5rem', marginBottom: 20 }}>Stay safe while you wait</h2>
      <div className="grid-2" style={{ marginBottom: 56 }}>
        {WATER_TIPS.map(tip => (
          <details key={tip.title} className="accordion">
            <summary>{tip.title}</summary>
            <p>{tip.text}</p>
          </details>
        ))}
      </div>

      <h2 style={{ fontSize: '1.5rem', marginBottom: 20 }}>Who to contact</h2>
      <div className="org-list" style={{ marginBottom: 56 }}>
        {ORG_DIRECTORY.map(org => (
          <div key={org.name} className="org-row">
            <div>
              <h3 style={{ fontSize: '1.02rem', marginBottom: 4 }}>{org.name}</h3>
              <p style={{ color: 'var(--ink-soft)', fontSize: '0.9rem' }}>{org.role}</p>
            </div>
            <span className="org-contact">{org.contact}</span>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: '1.5rem', marginBottom: 20 }}>Frequently asked questions</h2>
      <div>
        {FAQS.map(faq => (
          <details key={faq.q} className="accordion">
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
