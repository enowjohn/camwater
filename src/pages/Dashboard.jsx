import { useEffect, useMemo, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { getReports, updateStatus, ISSUE_MAP, ISSUE_TYPES, REGIONS } from '../data/store';
import { StatusBadge } from './RegionalMap';

const STATUS_COLORS = { open: '#E24B4A', 'in-progress': '#EF9F27', resolved: '#639922' };
const ISSUE_COLOR_HEX = { red: '#E24B4A', amber: '#EF9F27', teal: '#1D9E75' };

export default function Dashboard() {
  const [reports, setReports] = useState([]);

  useEffect(() => { setReports(getReports()); }, []);

  function handleStatusChange(id, status) {
    setReports(updateStatus(id, status));
  }

  const totals = useMemo(() => {
    const open = reports.filter(r => r.status === 'open').length;
    const inProgress = reports.filter(r => r.status === 'in-progress').length;
    const resolved = reports.filter(r => r.status === 'resolved').length;
    const totalVotes = reports.reduce((sum, r) => sum + r.votes, 0);
    return { open, inProgress, resolved, totalVotes, total: reports.length };
  }, [reports]);

  const byRegion = useMemo(() => {
    return REGIONS.map(region => ({
      region: region.length > 9 ? region.slice(0, 8) + '\u2026' : region,
      fullRegion: region,
      count: reports.filter(r => r.region === region).length,
    })).filter(r => r.count > 0).sort((a, b) => b.count - a.count);
  }, [reports]);

  const byType = useMemo(() => {
    return ISSUE_TYPES.map(t => ({
      name: t.label,
      value: reports.filter(r => r.type === t.id).length,
      color: ISSUE_COLOR_HEX[t.color],
    })).filter(t => t.value > 0);
  }, [reports]);

  const statusPie = [
    { name: 'Open', value: totals.open, color: STATUS_COLORS.open },
    { name: 'In progress', value: totals.inProgress, color: STATUS_COLORS['in-progress'] },
    { name: 'Resolved', value: totals.resolved, color: STATUS_COLORS.resolved },
  ].filter(s => s.value > 0);

  return (
    <div className="container section">
      <span className="eyebrow">Public dashboard</span>
      <h1 style={{ fontSize: '2.3rem', margin: '12px 0 10px' }}>Tracking progress, region by region</h1>
      <p style={{ color: 'var(--ink-soft)', maxWidth: 620, marginBottom: 32 }}>
        A live overview of every report submitted to CamAqua. Status updates
        below are simulated for this demo &mdash; in a real deployment, only
        verified local coordinators could change a report's status.
      </p>

      <div className="grid-4" style={{ marginBottom: 40 }}>
        <MetricCard num={totals.total} label="Total reports" color="var(--teal)" />
        <MetricCard num={totals.open} label="Open" color="#E24B4A" />
        <MetricCard num={totals.inProgress} label="In progress" color="#EF9F27" />
        <MetricCard num={totals.resolved} label="Resolved" color="#639922" />
      </div>

      <div className="grid-2" style={{ marginBottom: 48 }}>
        <div className="card">
          <h3 style={{ fontSize: '1.05rem', marginBottom: 16 }}>Reports by region</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={byRegion} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(27,77,74,0.08)" vertical={false} />
              <XAxis dataKey="region" tick={{ fontSize: 11, fill: 'var(--ink-soft)' }} interval={0} angle={-25} textAnchor="end" height={60} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: 'var(--ink-soft)' }} />
              <Tooltip
                formatter={(value, _name, props) => [value, props.payload.fullRegion]}
                contentStyle={{ borderRadius: 10, border: '1px solid rgba(27,77,74,0.1)', fontSize: 13 }}
              />
              <Bar dataKey="count" fill="#1B4D4A" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.05rem', marginBottom: 16 }}>Status breakdown</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={statusPie} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={3}>
                {statusPie.map(s => <Cell key={s.name} fill={s.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid rgba(27,77,74,0.1)', fontSize: 13 }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 48 }}>
        <h3 style={{ fontSize: '1.05rem', marginBottom: 16 }}>Issue types reported</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={byType} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(27,77,74,0.08)" horizontal={false} />
            <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: 'var(--ink-soft)' }} />
            <YAxis dataKey="name" type="category" width={170} tick={{ fontSize: 11, fill: 'var(--ink-soft)' }} />
            <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid rgba(27,77,74,0.1)', fontSize: 13 }} />
            <Bar dataKey="value" radius={[0, 6, 6, 0]}>
              {byType.map(t => <Cell key={t.name} fill={t.color} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <h2 style={{ fontSize: '1.5rem', marginBottom: 16 }}>Manage report status</h2>
      <p style={{ color: 'var(--ink-soft)', fontSize: '0.9rem', marginBottom: 20 }}>
        Click a status pill to update it &mdash; changes reflect instantly across
        the dashboard, map and community board.
      </p>
      <div className="admin-table">
        <div className="admin-row admin-head">
          <span>Issue</span>
          <span>Region</span>
          <span>Votes</span>
          <span>Status</span>
        </div>
        {reports.map(r => {
          const issue = ISSUE_MAP[r.type];
          return (
            <div key={r.id} className="admin-row">
              <div>
                <p style={{ fontWeight: 600, fontSize: '0.92rem' }}>{r.title}</p>
                <span className={`tag tag-${issue.color}`} style={{ marginTop: 4 }}>{issue.label}</span>
              </div>
              <span style={{ fontSize: '0.9rem' }}>{r.region}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--clay)' }}>{r.votes}</span>
              <div className="status-pills">
                {['open', 'in-progress', 'resolved'].map(s => (
                  <button
                    key={s}
                    onClick={() => handleStatusChange(r.id, s)}
                    className={`status-pill ${r.status === s ? 'is-active is-' + s : ''}`}
                  >
                    {s === 'in-progress' ? 'In progress' : s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MetricCard({ num, label, color }) {
  return (
    <div className="card" style={{ textAlign: 'left' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: 700, color }}>{num}</div>
      <p style={{ color: 'var(--ink-soft)', fontSize: '0.88rem', marginTop: 6 }}>{label}</p>
    </div>
  );
}
