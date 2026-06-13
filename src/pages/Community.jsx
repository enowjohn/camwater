import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getReports, upvoteReport, ISSUE_MAP, ISSUE_TYPES, REGIONS } from '../data/store';
import { StatusBadge } from './RegionalMap';

const SORTS = [
  { id: 'votes', label: 'Most votes' },
  { id: 'recent', label: 'Most recent' },
];

export default function Community() {
  const [reports, setReports] = useState([]);
  const [filterType, setFilterType] = useState('all');
  const [filterRegion, setFilterRegion] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sort, setSort] = useState('votes');
  const [voted, setVoted] = useState({});

  useEffect(() => { setReports(getReports()); }, []);

  function handleUpvote(id) {
    if (voted[id]) return;
    const updated = upvoteReport(id);
    setReports(updated);
    setVoted(v => ({ ...v, [id]: true }));
  }

  const filtered = useMemo(() => {
    let list = [...reports];
    if (filterType !== 'all') list = list.filter(r => r.type === filterType);
    if (filterRegion !== 'all') list = list.filter(r => r.region === filterRegion);
    if (filterStatus !== 'all') list = list.filter(r => r.status === filterStatus);
    if (sort === 'votes') list.sort((a, b) => b.votes - a.votes);
    else list.sort((a, b) => new Date(b.date) - new Date(a.date));
    return list;
  }, [reports, filterType, filterRegion, filterStatus, sort]);

  return (
    <div className="container section">
      <span className="eyebrow">Community board</span>
      <h1 style={{ fontSize: '2.3rem', margin: '12px 0 10px' }}>Reports from across Cameroon</h1>
      <p style={{ color: 'var(--ink-soft)', maxWidth: 620, marginBottom: 32 }}>
        Browse what your neighbours are reporting. Upvote issues you've also
        experienced to help highlight the most urgent problems.
      </p>

      <div className="filter-bar">
        <select value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="all">All issue types</option>
          {ISSUE_TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
        <select value={filterRegion} onChange={e => setFilterRegion(e.target.value)}>
          <option value="all">All regions</option>
          {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
          <option value="all">All statuses</option>
          <option value="open">Open</option>
          <option value="in-progress">In progress</option>
          <option value="resolved">Resolved</option>
        </select>
        <div className="sort-toggle">
          {SORTS.map(s => (
            <button
              key={s.id}
              className={sort === s.id ? 'is-active' : ''}
              onClick={() => setSort(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--ink-soft)', margin: '20px 0' }}>
        Showing {filtered.length} of {reports.length} reports
      </p>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--ink-soft)', marginBottom: 16 }}>No reports match these filters yet.</p>
          <Link to="/report" className="btn btn-primary">Report an issue</Link>
        </div>
      ) : (
        <div className="report-list">
          {filtered.map(r => {
            const issue = ISSUE_MAP[r.type];
            return (
              <div key={r.id} className="report-row">
                <button
                  className={`upvote-btn ${voted[r.id] ? 'is-voted' : ''}`}
                  onClick={() => handleUpvote(r.id)}
                  aria-label={`Upvote: ${r.title}`}
                >
                  <span className="upvote-arrow">&#9650;</span>
                  <span>{r.votes}</span>
                </button>
                <div className="report-body">
                  <div className="report-tags">
                    <span className={`tag tag-${issue.color}`}>{issue.label}</span>
                    <StatusBadge status={r.status} />
                  </div>
                  <h3 style={{ fontSize: '1.05rem', margin: '8px 0 4px' }}>{r.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', marginBottom: 8 }}>
                    {r.town}, {r.region} &middot; reported {r.date} by {r.reporter}
                  </p>
                  <p style={{ fontSize: '0.93rem' }}>{r.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
