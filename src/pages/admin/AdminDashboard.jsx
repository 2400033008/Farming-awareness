import { Link } from 'react-router-dom';
import { Users, FileText, BarChart3, ShieldCheck, Activity, AlertCircle, ChevronRight, TrendingUp } from 'lucide-react';

const recentActivity = [
    { event: 'New farmer registered', user: 'Suresh Patel, Punjab', time: '5 min ago', type: 'user' },
    { event: 'Expert article published', user: 'Dr. Meena Sharma', time: '22 min ago', type: 'content' },
    { event: 'Support ticket resolved', user: 'Karan Singh – Rice Blast', time: '1h ago', type: 'ticket' },
    { event: 'New discussion thread', user: 'Irrigation technique query', time: '2h ago', type: 'discussion' },
    { event: 'Content flagged for review', user: 'Anonymous post – misinformation', time: '3h ago', type: 'alert' },
];

const quickStats = [
    { icon: <Users size={22} />, value: '18,420', label: 'Total Users', change: '+142 this week', color: 'green' },
    { icon: <FileText size={22} />, value: '2,841', label: 'Content Pieces', change: '+24 this week', color: 'blue' },
    { icon: <Activity size={22} />, value: '94.2%', label: 'Platform Uptime', change: 'Last 30 days', color: 'amber' },
    { icon: <AlertCircle size={22} />, value: '7', label: 'Pending Reviews', change: '2 flagged content', color: 'purple' },
];

const activityIcons = { user: '👤', content: '📄', ticket: '✅', discussion: '💬', alert: '⚠️' };

export default function AdminDashboard() {
    const stored = JSON.parse(localStorage.getItem('agro_user') || '{}');
    return (
        <div>
            <h1 className="page-title">Admin Dashboard 🛡️</h1>
            <p className="page-subtitle">Platform overview and control center — {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>

            <div className="stats-grid">
                {quickStats.map((s, i) => (
                    <div key={i} className={`stat-card fade-in-delay-${i}`}>
                        <div className={`stat-icon ${s.color}`}>{s.icon}</div>
                        <div className="stat-info">
                            <div className="stat-value">{s.value}</div>
                            <div className="stat-label">{s.label}</div>
                            <div className="stat-change">{s.change}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid-2-1">
                {/* Activity Feed */}
                <div>
                    <div className="section-header">
                        <div className="section-title">Recent Activity</div>
                        <Link to="/admin/reports" className="btn btn-outline btn-sm">View Reports</Link>
                    </div>
                    <div className="data-table-wrap">
                        <table className="data-table">
                            <thead><tr><th>Event</th><th>Details</th><th>Time</th></tr></thead>
                            <tbody>
                                {recentActivity.map((a, i) => (
                                    <tr key={i}>
                                        <td>
                                            <span style={{ marginRight: 8 }}>{activityIcons[a.type]}</span>
                                            {a.event}
                                        </td>
                                        <td style={{ color: 'var(--text-dim)', fontSize: '0.83rem' }}>{a.user}</td>
                                        <td style={{ color: 'var(--text-dim)', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>{a.time}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick Actions */}
                <div>
                    <div className="section-header">
                        <div className="section-title">Quick Actions</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {[
                            { to: '/admin/users', icon: <Users size={18} />, label: 'Manage Users', desc: '18,420 registered users', badge: '142 new' },
                            { to: '/admin/manage-content', icon: <FileText size={18} />, label: 'Manage Content', desc: '2,841 pieces live', badge: '7 pending' },
                            { to: '/admin/reports', icon: <BarChart3 size={18} />, label: 'View Reports', desc: 'Analytics & data accuracy', badge: null },
                        ].map((action, i) => (
                            <Link key={i} to={action.to} style={{ textDecoration: 'none' }}>
                                <div className="glass-card" style={{ padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
                                    <div className="stat-icon green" style={{ width: 42, height: 42 }}>{action.icon}</div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{action.label}</div>
                                        <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>{action.desc}</div>
                                    </div>
                                    {action.badge && <span className="badge badge-amber">{action.badge}</span>}
                                    <ChevronRight size={16} color="var(--text-dim)" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
