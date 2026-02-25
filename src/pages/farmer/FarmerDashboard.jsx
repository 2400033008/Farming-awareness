import { Leaf, BookOpen, Sprout, TrendingUp, Bell, Calendar, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const user = JSON.parse(localStorage.getItem('agro_user') || '{}');

const recentResources = [
    { title: 'PM-KISAN Scheme Q1 2026 Disbursement', tag: 'Finance', date: 'Feb 22, 2026' },
    { title: 'Kharif Crop Sowing Advisory – February Update', tag: 'Crop Science', date: 'Feb 20, 2026' },
    { title: 'Soil Health Card Download Portal', tag: 'Soil', date: 'Feb 17, 2026' },
    { title: 'Drone Spraying Subsidy for Small Farmers', tag: 'Technology', date: 'Feb 14, 2026' },
];

const initiatives = [
    { title: 'Farmer-to-Consumer Direct Link Program', sector: 'Market', status: 'Active', participants: 1240 },
    { title: 'Organic Farming Cluster Initiative', sector: 'Organic', status: 'Active', participants: 874 },
    { title: 'Crop Insurance Awareness Drive', sector: 'Finance', status: 'Registering', participants: 3100 },
];

const tagColors = { Finance: 'badge-amber', 'Crop Science': 'badge-green', Soil: 'badge-amber', Technology: 'badge-blue' };

export default function FarmerDashboard() {
    const stored = JSON.parse(localStorage.getItem('agro_user') || '{}');
    return (
        <div>
            <h1 className="page-title">Good morning, {stored.name || 'Farmer'} 🌾</h1>
            <p className="page-subtitle">Here's what's happening on your farm portal today.</p>

            {/* Stats */}
            <div className="stats-grid">
                <div className="stat-card fade-in">
                    <div className="stat-icon green"><BookOpen size={22} /></div>
                    <div className="stat-info">
                        <div className="stat-value">48</div>
                        <div className="stat-label">Resources Available</div>
                        <div className="stat-change">↑ 6 new this week</div>
                    </div>
                </div>
                <div className="stat-card fade-in-delay-1">
                    <div className="stat-icon amber"><Sprout size={22} /></div>
                    <div className="stat-info">
                        <div className="stat-value">3</div>
                        <div className="stat-label">Active Initiatives</div>
                        <div className="stat-change">1 new opportunity</div>
                    </div>
                </div>
                <div className="stat-card fade-in-delay-2">
                    <div className="stat-icon blue"><TrendingUp size={22} /></div>
                    <div className="stat-info">
                        <div className="stat-value">12</div>
                        <div className="stat-label">Sectors Connected</div>
                        <div className="stat-change">↑ 2 this month</div>
                    </div>
                </div>
                <div className="stat-card fade-in-delay-3">
                    <div className="stat-icon purple"><Bell size={22} /></div>
                    <div className="stat-info">
                        <div className="stat-value">5</div>
                        <div className="stat-label">Unread Alerts</div>
                        <div className="stat-change">2 urgent</div>
                    </div>
                </div>
            </div>

            <div className="grid-2-1">
                {/* Resources Table */}
                <div>
                    <div className="section-header">
                        <div className="section-title">Recent Resources</div>
                        <Link to="/farmer/resources" className="btn btn-outline btn-sm">View All <ChevronRight size={14} /></Link>
                    </div>
                    <div className="data-table-wrap">
                        <table className="data-table">
                            <thead><tr><th>Title</th><th>Category</th><th>Date</th></tr></thead>
                            <tbody>
                                {recentResources.map((r, i) => (
                                    <tr key={i}>
                                        <td style={{ fontWeight: 500 }}>{r.title}</td>
                                        <td><span className={`badge ${tagColors[r.tag] || 'badge-green'}`}>{r.tag}</span></td>
                                        <td style={{ color: 'var(--text-dim)', fontSize: '0.82rem' }}>{r.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Initiatives */}
                <div>
                    <div className="section-header">
                        <div className="section-title">Initiatives</div>
                        <Link to="/farmer/initiatives" className="btn btn-outline btn-sm">All</Link>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {initiatives.map((ini, i) => (
                            <div key={i} className="glass-card" style={{ padding: 18 }}>
                                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: 8 }}>{ini.title}</div>
                                <div style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
                                    <div>
                                        <span className="badge badge-green" style={{ marginRight: 8 }}>{ini.sector}</span>
                                        <span className={`badge ${ini.status === 'Active' ? 'badge-green' : 'badge-amber'}`}>{ini.status}</span>
                                    </div>
                                    <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>👥 {ini.participants}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
