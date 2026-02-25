import { Link } from 'react-router-dom';
import { FileText, FlaskConical, Users, Star, ChevronRight, TrendingUp } from 'lucide-react';

const recentContent = [
    { title: 'Integrated Pest Management for Rabi Season', views: 1842, date: 'Feb 22, 2026', status: 'Published' },
    { title: 'Soil Microbiome and its Role in Crop Yield', views: 924, date: 'Feb 18, 2026', status: 'Published' },
    { title: 'Water-Use Efficiency in Dryland Agriculture', views: 341, date: 'Feb 14, 2026', status: 'Draft' },
];

const supportTickets = [
    { farmer: 'Ravi Kumar', issue: 'Aphid infestation on mustard crop', urgency: 'High', date: 'Feb 23, 2026' },
    { farmer: 'Priya Venkat', issue: 'Soil pH too acidic for paddy cultivation', urgency: 'Medium', date: 'Feb 22, 2026' },
    { farmer: 'Karan Singh', issue: 'Rice blast disease symptoms', urgency: 'High', date: 'Feb 22, 2026' },
];

export default function ExpertDashboard() {
    const stored = JSON.parse(localStorage.getItem('agro_user') || '{}');
    return (
        <div>
            <h1 className="page-title">Welcome, Dr. {stored.name || 'Expert'} 🔬</h1>
            <p className="page-subtitle">Your expert guidance is helping thousands of farmers today.</p>

            <div className="stats-grid">
                <div className="stat-card fade-in">
                    <div className="stat-icon blue"><FileText size={22} /></div>
                    <div className="stat-info">
                        <div className="stat-value">24</div>
                        <div className="stat-label">Articles Published</div>
                        <div className="stat-change">↑ 3 this month</div>
                    </div>
                </div>
                <div className="stat-card fade-in-delay-1">
                    <div className="stat-icon green"><Users size={22} /></div>
                    <div className="stat-info">
                        <div className="stat-value">5,240</div>
                        <div className="stat-label">Farmers Reached</div>
                        <div className="stat-change">↑ 12% this month</div>
                    </div>
                </div>
                <div className="stat-card fade-in-delay-2">
                    <div className="stat-icon amber"><FlaskConical size={22} /></div>
                    <div className="stat-info">
                        <div className="stat-value">18</div>
                        <div className="stat-label">Open Support Tickets</div>
                        <div className="stat-change">3 urgent</div>
                    </div>
                </div>
                <div className="stat-card fade-in-delay-3">
                    <div className="stat-icon purple"><Star size={22} /></div>
                    <div className="stat-info">
                        <div className="stat-value">4.9</div>
                        <div className="stat-label">Expert Rating</div>
                        <div className="stat-change">⭐ Top 5% of experts</div>
                    </div>
                </div>
            </div>

            <div className="grid-2-1">
                {/* Recent Content */}
                <div>
                    <div className="section-header">
                        <div className="section-title">My Content</div>
                        <Link to="/expert/create-content" className="btn btn-primary btn-sm">+ New Article</Link>
                    </div>
                    <div className="data-table-wrap">
                        <table className="data-table">
                            <thead><tr><th>Title</th><th>Views</th><th>Status</th><th>Date</th></tr></thead>
                            <tbody>
                                {recentContent.map((c, i) => (
                                    <tr key={i}>
                                        <td style={{ fontWeight: 500, maxWidth: 260 }}>{c.title}</td>
                                        <td style={{ color: 'var(--green-400)' }}>{c.views.toLocaleString()}</td>
                                        <td><span className={`badge ${c.status === 'Published' ? 'badge-green' : 'badge-gray'}`}>{c.status}</span></td>
                                        <td style={{ color: 'var(--text-dim)', fontSize: '0.82rem' }}>{c.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pending Tickets */}
                <div>
                    <div className="section-header">
                        <div className="section-title">Support Requests</div>
                        <Link to="/expert/guidance" className="btn btn-outline btn-sm">All</Link>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {supportTickets.map((t, i) => (
                            <div key={i} className="glass-card" style={{ padding: 16 }}>
                                <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: 6 }}>{t.farmer}</div>
                                <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginBottom: 10 }}>{t.issue}</div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span className={`badge ${t.urgency === 'High' ? 'badge-red' : 'badge-amber'}`}>{t.urgency}</span>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{t.date}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
