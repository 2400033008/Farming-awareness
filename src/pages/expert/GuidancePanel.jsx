import { CheckCircle, Clock, AlertTriangle, MessageSquare } from 'lucide-react';

const tickets = [
    { farmer: 'Ravi Kumar', location: 'Haryana', issue: 'Aphid infestation on mustard crop – leaves curling badly', urgency: 'High', date: 'Feb 23, 2026', status: 'Open' },
    { farmer: 'Priya Venkat', location: 'Tamil Nadu', issue: 'Soil pH too acidic – rice yield has dropped 30% this season', urgency: 'High', date: 'Feb 22, 2026', status: 'Open' },
    { farmer: 'Karan Singh', location: 'Punjab', issue: 'Rice blast disease visible on leaves – need treatment protocol', urgency: 'High', date: 'Feb 22, 2026', status: 'In Progress' },
    { farmer: 'Anita Desai', location: 'Maharashtra', issue: 'Cotton bollworm resisting conventional pesticides', urgency: 'Medium', date: 'Feb 21, 2026', status: 'Open' },
    { farmer: 'Mohammed Afzal', location: 'Andhra Pradesh', issue: 'Groundnut pod development poor despite good crop growth', urgency: 'Medium', date: 'Feb 20, 2026', status: 'Resolved' },
    { farmer: 'Sunita Sharma', location: 'Rajasthan', issue: 'Waterlogging in field after unseasonal rain – crop damage', urgency: 'Low', date: 'Feb 19, 2026', status: 'Resolved' },
];

const urgencyBadge = { High: 'badge-red', Medium: 'badge-amber', Low: 'badge-gray' };
const statusBadge = { Open: 'badge-red', 'In Progress': 'badge-amber', Resolved: 'badge-green' };

export default function GuidancePanel() {
    return (
        <div>
            <h1 className="page-title">Farmer Guidance Panel</h1>
            <p className="page-subtitle">Support requests from farmers needing expert advice</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 28 }}>
                {[
                    { icon: <AlertTriangle size={20} />, value: 4, label: 'Open Tickets', bg: 'rgba(239,68,68,0.1)', color: '#f87171' },
                    { icon: <Clock size={20} />, value: 1, label: 'In Progress', bg: 'rgba(217,119,6,0.1)', color: '#fbbf24' },
                    { icon: <CheckCircle size={20} />, value: 2, label: 'Resolved', bg: 'rgba(34,197,94,0.1)', color: '#4ade80' },
                ].map((s, i) => (
                    <div key={i} className="stat-card">
                        <div className="stat-icon" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
                        <div className="stat-info">
                            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                            <div className="stat-label">{s.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {tickets.map((t, i) => (
                    <div key={i} className="glass-card fade-in" style={{ padding: '22px 24px', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                        <div className="avatar" style={{ background: 'var(--surface-3)', color: 'var(--green-400)', border: '2px solid var(--border)', fontSize: '1rem', width: 44, height: 44 }}>
                            {t.farmer[0]}
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', gap: 10, marginBottom: 8, flexWrap: 'wrap' }}>
                                <span className={`badge ${statusBadge[t.status]}`}>{t.status}</span>
                                <span className={`badge ${urgencyBadge[t.urgency]}`}>{t.urgency} Priority</span>
                                <span style={{ fontSize: '0.76rem', color: 'var(--text-dim)' }}>📍 {t.location}</span>
                            </div>
                            <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: 6 }}>{t.farmer}</div>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: 12, lineHeight: 1.6 }}>{t.issue}</p>
                            <div style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
                                <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>📅 {t.date}</span>
                                {t.status !== 'Resolved' && (
                                    <div style={{ display: 'flex', gap: 8 }}>
                                        <button className="btn btn-primary btn-sm"><MessageSquare size={13} /> Respond</button>
                                        {t.status === 'Open' && <button className="btn btn-secondary btn-sm">In Progress</button>}
                                        <button className="btn btn-outline btn-sm"><CheckCircle size={13} /> Resolve</button>
                                    </div>
                                )}
                                {t.status === 'Resolved' && <span className="badge badge-green">✓ Resolved</span>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
