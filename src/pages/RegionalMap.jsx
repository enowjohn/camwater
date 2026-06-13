import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getReports, ISSUE_MAP, REGIONS } from '../data/store';

export default function RegionalMap() {
  const [reports, setReports] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => { setReports(getReports()); }, []);

  const regionCounts = useMemo(() => {
    const map = {};
    REGIONS.forEach(r => { map[r] = { open: 0, total: 0 }; });
    reports.forEach(r => {
      if (!map[r.region]) map[r.region] = { open: 0, total: 0 };
      map[r.region].total += 1;
      if (r.status !== 'resolved') map[r.region].open += 1;
    });
    return map;
  }, [reports]);

  const maxTotal = Math.max(1, ...Object.values(regionCounts).map(c => c.total));

  const selectedReports = selected
    ? reports.filter(r => r.region === selected)
    : [];

  return (
    <div className="container section">
      <span className="eyebrow">Regional map</span>
      <h1 style={{ fontSize: '2.3rem', margin: '12px 0 10px' }}>Where issues are being reported</h1>
      <p style={{ color: 'var(--ink-soft)', maxWidth: 620, marginBottom: 36 }}>
        Click on any region to see active reports from that area. Darker tiles
        indicate more reported issues &mdash; this is community-submitted data,
        not an official survey.
      </p>

      <div className="region-grid">
        {REGIONS.map(region => {
          const count = regionCounts[region] || { open: 0, total: 0 };
          const intensity = count.total / maxTotal;
          const isActive = selected === region;
          return (
            <button
              key={region}
              className={`region-tile ${isActive ? 'is-active' : ''}`}
              style={{ '--intensity': intensity }}
              onClick={() => setSelected(isActive ? null : region)}
            >
              <span className="region-name">{region}</span>
              <span className="region-count">{count.total} report{count.total === 1 ? '' : 's'}</span>
              {count.open > 0 && <span className="region-open">{count.open} unresolved</span>}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="region-detail">
          <div className="region-detail-head">
            <h2 style={{ fontSize: '1.5rem' }}>{selected} region</h2>
            <button className="btn btn-light" onClick={() => setSelected(null)}>Close</button>
          </div>
          {selectedReports.length === 0 ? (
            <p style={{ color: 'var(--ink-soft)' }}>No reports yet from this region. Be the first to <Link to="/report" style={{ color: 'var(--clay)', fontWeight: 600 }}>report an issue</Link>.</p>
          ) : (
            <div className="grid-2">
              {selectedReports.map(r => {
                const issue = ISSUE_MAP[r.type];
                return (
                  <div key={r.id} className="card">
                    <span className={`tag tag-${issue.color}`}>{issue.label}</span>
                    <h3 style={{ fontSize: '1.05rem', margin: '12px 0 6px' }}>{r.title}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', marginBottom: 10 }}>{r.town} &middot; reported {r.date}</p>
                    <p style={{ fontSize: '0.92rem' }}>{r.description}</p>
                    <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <StatusBadge status={r.status} />
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--clay)', fontWeight: 700 }}>{r.votes} votes</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      <div className="card" style={{ marginTop: 40, background: 'var(--sand)' }}>
        <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>About this map</h3>
        <p style={{ color: 'var(--ink-soft)', fontSize: '0.92rem' }}>
          Tile shading reflects how many community reports exist for each region
          relative to the busiest region. As more residents submit reports, this
          map updates instantly &mdash; helping NGOs and local councils spot
          patterns across the Far North, North West, South West and beyond.
        </p>
      </div>
    </div>
  );
}

export function StatusBadge({ status }) {
  const map = {
    open: { label: 'Open', cls: 'tag-red' },
    'in-progress': { label: 'In progress', cls: 'tag-amber' },
    resolved: { label: 'Resolved', cls: 'tag-green' },
  };
  const s = map[status] || map.open;
  return <span className={`tag ${s.cls}`}>{s.label}</span>;
}
