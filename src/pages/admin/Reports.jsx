const monthlyData = [
    { month: 'Sep', users: 55, content: 30 },
    { month: 'Oct', users: 70, content: 45 },
    { month: 'Nov', users: 85, content: 52 },
    { month: 'Dec', users: 95, content: 60 },
    { month: 'Jan', users: 120, content: 75 },
    { month: 'Feb', users: 142, content: 90 },
];

const roleBreakdown = [
    { role: 'Farmers', count: 12840, pct: 70, color: '#22c55e', bg: 'rgba(34,197,94,0.2)' },
    { role: 'Public', count: 4200, pct: 23, color: '#60a5fa', bg: 'rgba(59,130,246,0.2)' },
    { role: 'Experts', count: 850, pct: 5, color: '#fbbf24', bg: 'rgba(217,119,6,0.2)' },
    { role: 'Admins', count: 30, pct: 2, color: '#c4b5fd', bg: 'rgba(167,139,250,0.2)' },
];

const topCategories = [
    { cat: 'Crop Science', views: 42800 },
    { cat: 'Finance', views: 38200 },
    { cat: 'Technology', views: 31500 },
    { cat: 'Soil Health', views: 24100 },
    { cat: 'Organic', views: 19800 },
    { cat: 'Market', views: 15600 },
];

const maxViews = Math.max(...topCategories.map(c => c.views));

export default function Reports() {
    return (
        <div>
            <h1 className="page-title">Reports & Analytics</h1>
            <p className="page-subtitle">Platform performance, data accuracy, and user engagement insights</p>

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
                {[
                    { label: 'Total Users', value: '18,420', change: '+142 this week', color: '#22c55e' },
                    { label: 'Total Content', value: '2,841', change: '+90 this month', color: '#60a5fa' },
                    { label: 'Avg. Daily Visits', value: '8,240', change: '↑ 14% MoM', color: '#fbbf24' },
                    { label: 'Data Accuracy', value: '97.3%', change: '↑ 0.4% improved', color: '#c4b5fd' },
                ].map((s, i) => (
                    <div key={i} className="glass-card fade-in" style={{ padding: '22px 20px', textAlign: 'center' }}>
                        <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '2rem', fontWeight: 800, color: s.color }}>{s.value}</div>
                        <div style={{ fontSize: '0.83rem', color: 'var(--text-muted)', marginTop: 4, fontWeight: 600 }}>{s.label}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--green-400)', marginTop: 6 }}>{s.change}</div>
                    </div>
                ))}
            </div>

            <div className="grid-2" style={{ alignItems: 'start' }}>
                {/* Monthly Bar Chart */}
                <div className="glass-card" style={{ padding: 24 }}>
                    <div className="section-title" style={{ marginBottom: 8 }}>Monthly New Users</div>
                    <div className="section-subtitle" style={{ marginBottom: 20 }}>Sep 2025 – Feb 2026</div>
                    <div className="bar-chart" style={{ height: 120 }}>
                        {monthlyData.map((d, i) => (
                            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <div
                                    className="bar-item"
                                    style={{
                                        height: `${(d.users / 142) * 100}%`,
                                        background: `linear-gradient(to top, var(--green-700), var(--green-400))`,
                                        width: '100%',
                                        borderRadius: '4px 4px 0 0',
                                    }}
                                    title={`${d.users} users`}
                                />
                                <div className="bar-label">{d.month}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Category Bar Chart */}
                <div className="glass-card" style={{ padding: 24 }}>
                    <div className="section-title" style={{ marginBottom: 8 }}>Content Views by Category</div>
                    <div className="section-subtitle" style={{ marginBottom: 20 }}>All time</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {topCategories.map((c, i) => (
                            <div key={i}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                                    <span style={{ fontWeight: 600 }}>{c.cat}</span>
                                    <span style={{ color: 'var(--green-400)' }}>{c.views.toLocaleString()}</span>
                                </div>
                                <div style={{ height: 8, background: 'var(--surface-3)', borderRadius: 4, overflow: 'hidden' }}>
                                    <div style={{
                                        height: '100%',
                                        width: `${(c.views / maxViews) * 100}%`,
                                        background: 'linear-gradient(90deg, var(--green-700), var(--green-400))',
                                        borderRadius: 4,
                                    }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Role Breakdown */}
                <div className="glass-card" style={{ padding: 24 }}>
                    <div className="section-title" style={{ marginBottom: 8 }}>User Role Distribution</div>
                    <div className="section-subtitle" style={{ marginBottom: 20 }}>Total registered users by role</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {roleBreakdown.map((r, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                <div style={{ width: 42, height: 42, borderRadius: 10, background: r.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1rem', color: r.color, flexShrink: 0 }}>
                                    {r.pct}%
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                        <span style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text-primary)' }}>{r.role}</span>
                                        <span style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>{r.count.toLocaleString()}</span>
                                    </div>
                                    <div style={{ height: 6, background: 'var(--surface-3)', borderRadius: 3, overflow: 'hidden' }}>
                                        <div style={{ height: '100%', width: `${r.pct}%`, background: r.color, borderRadius: 3 }} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Data Accuracy */}
                <div className="glass-card" style={{ padding: 24 }}>
                    <div className="section-title" style={{ marginBottom: 8 }}>Data Accuracy Metrics</div>
                    <div className="section-subtitle" style={{ marginBottom: 20 }}>Quality control status</div>
                    {[
                        { metric: 'Content Fact-Checked', score: 97.3, status: 'Excellent' },
                        { metric: 'User Profile Verified', score: 88.4, status: 'Good' },
                        { metric: 'Resource Links Active', score: 99.1, status: 'Excellent' },
                        { metric: 'Scheme Data Updated', score: 95.7, status: 'Excellent' },
                        { metric: 'Expert Credentials Verified', score: 82.5, status: 'Good' },
                    ].map((m, i) => (
                        <div key={i} style={{ marginBottom: 14 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                                <span style={{ fontSize: '0.83rem', color: 'var(--text-muted)', fontWeight: 500 }}>{m.metric}</span>
                                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: m.score >= 95 ? 'var(--green-400)' : '#fbbf24' }}>{m.score}%</span>
                            </div>
                            <div style={{ height: 6, background: 'var(--surface-3)', borderRadius: 3 }}>
                                <div style={{ height: '100%', width: `${m.score}%`, background: m.score >= 95 ? 'var(--green-500)' : '#d97706', borderRadius: 3 }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
