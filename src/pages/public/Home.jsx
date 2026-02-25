import { Link } from 'react-router-dom';
import { ArrowRight, Users, BookOpen, Globe, Sprout, TrendingUp, ShieldCheck } from 'lucide-react';

const stats = [
    { icon: '🌾', value: '2.4M+', label: 'Farmers Empowered' },
    { icon: '📚', value: '12,000+', label: 'Resources Available' },
    { icon: '🔬', value: '850+', label: 'Agricultural Experts' },
    { icon: '🌍', value: '28 States', label: 'Covered Across India' },
];

const articles = [
    { tag: 'Crop Science', title: 'Modern Techniques for Wheat Cultivation in Semi-Arid Regions', author: 'Dr. Meena Sharma', date: 'Feb 20, 2026', readTime: '6 min' },
    { tag: 'Finance', title: 'Government Subsidies & Schemes Available for Small Farmers 2026', author: 'Agri Ministry', date: 'Feb 18, 2026', readTime: '4 min' },
    { tag: 'Technology', title: 'Drone-Assisted Irrigation: How AI is Revolutionizing Indian Farming', author: 'TechFarm Labs', date: 'Feb 15, 2026', readTime: '8 min' },
    { tag: 'Organic', title: 'Transitioning to Organic Farming: A Step-by-Step Guide', author: 'Dr. Raj Nair', date: 'Feb 12, 2026', readTime: '10 min' },
    { tag: 'Market', title: 'Understanding MSP and How to Maximize Your Crop Returns', author: 'Market Watch', date: 'Feb 10, 2026', readTime: '5 min' },
    { tag: 'Soil Health', title: 'Soil Testing Basics: Why Every Farmer Should Test Their Soil', author: 'KVK Punjab', date: 'Feb 8, 2026', readTime: '7 min' },
];

const tagColors = {
    'Crop Science': 'badge-green',
    'Finance': 'badge-amber',
    'Technology': 'badge-blue',
    'Organic': 'badge-green',
    'Market': 'badge-purple',
    'Soil Health': 'badge-amber',
};

export default function Home() {
    const user = JSON.parse(localStorage.getItem('agro_user') || 'null');

    return (
        <div style={{ paddingTop: user ? 0 : 'var(--navbar-height)' }}>
            {/* Hero */}
            <section className="hero-section">
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <div className="hero-badge fade-in">
                        <span>🌿</span> FSAD-PS17 · Farming for a Better Tomorrow
                    </div>
                    <h1 className="hero-title fade-in-delay-1">
                        Empowering Farmers.<br />Inspiring Society.
                    </h1>
                    <p className="hero-desc fade-in-delay-2">
                        AgroConnect raises awareness about the importance of farming and provides resources, guidance,
                        and opportunities to help farmers benefit from various sectors across India.
                    </p>
                    <div className="hero-actions fade-in-delay-3">
                        <Link to="/explore" className="btn btn-primary btn-lg">
                            Explore Resources <ArrowRight size={18} />
                        </Link>
                        <Link to={user ? '#' : '/register'} className="btn btn-secondary btn-lg">
                            {user ? 'Go to Dashboard' : 'Join the Community'}
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <div style={{ padding: '48px 40px 0' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, maxWidth: 1100, margin: '0 auto' }}>
                    {stats.map((s, i) => (
                        <div key={i} className={`glass-card fade-in-delay-${i}`} style={{ padding: '28px 24px', textAlign: 'center' }}>
                            <div style={{ fontSize: '2.2rem', marginBottom: 10 }}>{s.icon}</div>
                            <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '2.2rem', fontWeight: 800, color: 'var(--green-400)' }}>{s.value}</div>
                            <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginTop: 4 }}>{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* Featured Articles */}
                <div style={{ maxWidth: 1100, margin: '48px auto 0' }}>
                    <div className="section-header">
                        <div>
                            <div className="section-title">Featured Articles</div>
                            <div className="section-subtitle">Latest knowledge from our experts</div>
                        </div>
                        <Link to="/explore" className="btn btn-outline btn-sm">View All</Link>
                    </div>

                    <div className="grid-3">
                        {articles.map((a, i) => (
                            <div key={i} className="resource-card fade-in">
                                <span className={`badge ${tagColors[a.tag] || 'badge-green'}`} style={{ marginBottom: 14 }}>{a.tag}</span>
                                <div className="resource-title">{a.title}</div>
                                <div className="resource-meta">
                                    <span>✍️ {a.author}</span>
                                    <span>📅 {a.date}</span>
                                    <span>⏱ {a.readTime}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Role Cards */}
                <div style={{ maxWidth: 1100, margin: '48px auto 0', paddingBottom: 48 }}>
                    <div className="section-header">
                        <div>
                            <div className="section-title">Who Uses AgroConnect?</div>
                            <div className="section-subtitle">Four portals, one mission</div>
                        </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
                        {[
                            { icon: '🛡️', role: 'Admin', desc: 'Manage platform content, oversee user interactions, and ensure data accuracy.', color: '#c4b5fd', bg: 'rgba(167,139,250,0.08)' },
                            { icon: '🌾', role: 'Farmer', desc: 'Access resources, connect with different sectors, and participate in farming initiatives.', color: '#4ade80', bg: 'rgba(34,197,94,0.08)' },
                            { icon: '🔬', role: 'Agricultural Expert', desc: 'Provide guidance, create educational content, and support farmers\' needs.', color: '#fbbf24', bg: 'rgba(217,119,6,0.08)' },
                            { icon: '🌍', role: 'Public', desc: 'Explore content, learn about farming, and engage in community discussions.', color: '#60a5fa', bg: 'rgba(59,130,246,0.08)' },
                        ].map((r, i) => (
                            <div key={i} className="glass-card" style={{ padding: '28px', display: 'flex', gap: 20, alignItems: 'flex-start', background: r.bg }}>
                                <div style={{ fontSize: '2.5rem', flexShrink: 0 }}>{r.icon}</div>
                                <div>
                                    <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: r.color, marginBottom: 8 }}>{r.role}</div>
                                    <div style={{ fontSize: '0.88rem', color: 'var(--text-dim)', lineHeight: 1.6 }}>{r.desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
