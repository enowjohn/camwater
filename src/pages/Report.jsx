import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addReport, ISSUE_TYPES, REGIONS } from '../data/store';

const initialForm = {
  title: '',
  type: ISSUE_TYPES[0].id,
  region: REGIONS[0],
  town: '',
  description: '',
  reporter: '',
};

export default function Report() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function update(field, value) {
    setForm(f => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.town.trim() || !form.description.trim()) {
      setError('Please fill in the title, town/village, and description.');
      return;
    }
    setError('');
    addReport({ ...form, reporter: form.reporter.trim() || 'Anonymous' });
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="container section" style={{ maxWidth: 640, textAlign: 'center' }}>
        <span className="tag tag-green">Report received</span>
        <h1 style={{ fontSize: '2.2rem', margin: '18px 0 14px' }}>Thank you &mdash; your report is now live</h1>
        <p style={{ color: 'var(--ink-soft)', marginBottom: 28 }}>
          Your report has been added to the community board and the public dashboard.
          Neighbours can now upvote it to help prioritise a response.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => { setForm(initialForm); setSubmitted(false); }}>
            Report another issue
          </button>
          <button className="btn btn-outline" onClick={() => navigate('/community')}>
            View community board
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container section" style={{ maxWidth: 760 }}>
      <span className="eyebrow">Report an issue</span>
      <h1 style={{ fontSize: '2.4rem', margin: '12px 0 10px' }}>Tell us what's happening in your community</h1>
      <p style={{ color: 'var(--ink-soft)', marginBottom: 36, maxWidth: 560 }}>
        Every detail helps. A clear, specific report makes it easier for
        volunteers, local authorities and NGOs to understand the problem and act on it.
      </p>

      <form onSubmit={handleSubmit} className="form-card">
        <div className="form-row">
          <label htmlFor="title">Issue title</label>
          <input
            id="title"
            type="text"
            placeholder="e.g. Borehole pump broken for 3 weeks"
            value={form.title}
            onChange={e => update('title', e.target.value)}
          />
        </div>

        <div className="form-grid">
          <div className="form-row">
            <label htmlFor="type">Type of issue</label>
            <select id="type" value={form.type} onChange={e => update('type', e.target.value)}>
              {ISSUE_TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          </div>
          <div className="form-row">
            <label htmlFor="region">Region</label>
            <select id="region" value={form.region} onChange={e => update('region', e.target.value)}>
              {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        </div>

        <div className="form-row">
          <label htmlFor="town">Town / village / quarter</label>
          <input
            id="town"
            type="text"
            placeholder="e.g. Bamenda, Mile 4 quarter"
            value={form.town}
            onChange={e => update('town', e.target.value)}
          />
        </div>

        <div className="form-row">
          <label htmlFor="description">Describe the problem</label>
          <textarea
            id="description"
            rows={5}
            placeholder="What's wrong, how long has it been an issue, and who is affected?"
            value={form.description}
            onChange={e => update('description', e.target.value)}
          />
        </div>

        <div className="form-row">
          <label htmlFor="reporter">Your name (optional)</label>
          <input
            id="reporter"
            type="text"
            placeholder="Leave blank to report anonymously"
            value={form.reporter}
            onChange={e => update('reporter', e.target.value)}
          />
        </div>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
          Submit report
        </button>
      </form>

      <div className="card" style={{ marginTop: 28, background: 'var(--sand)' }}>
        <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>What happens after you submit?</h3>
        <p style={{ color: 'var(--ink-soft)', fontSize: '0.92rem' }}>
          Your report appears immediately on the <strong>Community board</strong> and
          the public <strong>Dashboard</strong>. Other residents can upvote it,
          and its status updates as the issue moves from <em>open</em> to{' '}
          <em>in progress</em> to <em>resolved</em>.
        </p>
      </div>
    </div>
  );
}
