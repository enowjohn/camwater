const STORAGE_KEY = 'camaqua_reports_v1';

export const REGIONS = [
  'Far North', 'North', 'Adamaoua', 'North West', 'South West',
  'West', 'Littoral', 'Centre', 'South', 'East'
];

export const ISSUE_TYPES = [
  { id: 'no-access', label: 'No water access point', color: 'red' },
  { id: 'broken', label: 'Broken borehole / pump', color: 'amber' },
  { id: 'contaminated', label: 'Contaminated water source', color: 'red' },
  { id: 'sanitation', label: 'Lack of sanitation facility', color: 'amber' },
  { id: 'distance', label: 'Long distance to water point', color: 'amber' },
  { id: 'flooding', label: 'Flooding / drainage issue', color: 'teal' },
];

const SEED_REPORTS = [
  { id: 'r1', title: 'Borehole pump broken for 3 weeks', region: 'North West', town: 'Bamenda', type: 'broken', description: 'The community borehole near Mile 4 has been broken since last month. Families now walk over 2km to fetch water.', status: 'in-progress', votes: 47, date: '2026-05-28', reporter: 'Aisha N.' },
  { id: 'r2', title: 'Open defecation near primary school', region: 'Far North', town: 'Maroua', type: 'sanitation', description: 'No latrines at GS Domayo. Over 300 children affected, risk of disease outbreak during rainy season.', status: 'open', votes: 63, date: '2026-06-02', reporter: 'Moussa B.' },
  { id: 'r3', title: 'Water source contaminated after flooding', region: 'Littoral', town: 'Douala (Bonaberi)', type: 'contaminated', description: 'Recent floods have mixed sewage into the local well. Several children reported diarrhea cases this week.', status: 'open', votes: 81, date: '2026-06-05', reporter: 'Esther T.' },
  { id: 'r4', title: 'No water point within 5km radius', region: 'East', town: 'Bertoua outskirts', type: 'no-access', description: 'Village of about 400 people has no functional water point. Women and children walk 5km daily to the nearest stream.', status: 'open', votes: 39, date: '2026-05-30', reporter: 'Jean P.' },
  { id: 'r5', title: 'Drainage blocked, street floods every rain', region: 'Centre', town: 'Yaoundé (Nkolbisson)', type: 'flooding', description: 'Blocked drainage channel causes flooding that contaminates nearby wells with runoff.', status: 'resolved', votes: 28, date: '2026-05-10', reporter: 'Paul K.' },
  { id: 'r6', title: 'Borehole abandoned, needs repair', region: 'Adamaoua', town: 'Ngaoundéré', type: 'broken', description: 'A NGO-built borehole stopped working 6 months ago. No technician has visited since.', status: 'in-progress', votes: 22, date: '2026-06-01', reporter: 'Hawa S.' },
  { id: 'r7', title: 'Community well dries up every dry season', region: 'South West', town: 'Buea', type: 'no-access', description: 'The only shared well in our quarter dries completely from December to March, forcing families to buy water at high prices.', status: 'open', votes: 55, date: '2026-06-08', reporter: 'Linda M.' },
  { id: 'r8', title: 'No public toilets at main market', region: 'West', town: 'Bafoussam', type: 'sanitation', description: 'Bafoussam central market has thousands of daily visitors but only one functioning latrine block.', status: 'open', votes: 34, date: '2026-06-10', reporter: 'Eric F.' },
];

export function getReports() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_REPORTS));
      return SEED_REPORTS;
    }
    return JSON.parse(raw);
  } catch {
    return SEED_REPORTS;
  }
}

export function saveReports(reports) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  } catch {
    /* ignore */
  }
}

export function addReport(report) {
  const reports = getReports();
  const newReport = {
    id: 'r' + (Date.now()),
    status: 'open',
    votes: 1,
    date: new Date().toISOString().slice(0, 10),
    ...report,
  };
  const updated = [newReport, ...reports];
  saveReports(updated);
  return updated;
}

export function upvoteReport(id) {
  const reports = getReports();
  const updated = reports.map(r => r.id === id ? { ...r, votes: r.votes + 1 } : r);
  saveReports(updated);
  return updated;
}

export function updateStatus(id, status) {
  const reports = getReports();
  const updated = reports.map(r => r.id === id ? { ...r, status } : r);
  saveReports(updated);
  return updated;
}

export const ISSUE_MAP = Object.fromEntries(ISSUE_TYPES.map(t => [t.id, t]));
