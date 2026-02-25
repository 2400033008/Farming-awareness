import { useState } from 'react';
import { Search, Filter } from 'lucide-react';

const categories = ['All', 'Crop Science', 'Finance', 'Technology', 'Organic', 'Market', 'Soil Health', 'Irrigation', 'Livestock'];

const articles = [
    { tag: 'Crop Science', title: 'Modern Techniques for Wheat Cultivation in Semi-Arid Regions', author: 'Dr. Meena Sharma', date: 'Feb 20, 2026', readTime: '6 min', desc: 'Comprehensive guide on adapting wheat farming for water-scarce regions.' },
    { tag: 'Finance', title: 'Government Subsidies & Schemes for Farmers 2026', author: 'Agri Ministry', date: 'Feb 18, 2026', readTime: '4 min', desc: 'Complete list of central and state government schemes for farmers.' },
    { tag: 'Technology', title: 'Drone-Assisted Irrigation: AI Revolutionizing Farming', author: 'TechFarm Labs', date: 'Feb 15, 2026', readTime: '8 min', desc: 'How precision agriculture and AI are changing water management.' },
    { tag: 'Organic', title: 'Transitioning to Organic Farming: A Step-by-Step Guide', author: 'Dr. Raj Nair', date: 'Feb 12, 2026', readTime: '10 min', desc: 'Everything you need to know to start your organic farming journey.' },
    { tag: 'Market', title: 'Understanding MSP and Maximize Crop Returns', author: 'Market Watch', date: 'Feb 10, 2026', readTime: '5 min', desc: 'Demystifying minimum support price and how farmers can benefit.' },
    { tag: 'Soil Health', title: 'Soil Testing Basics: Why Every Farmer Should Test Soil', author: 'KVK Punjab', date: 'Feb 8, 2026', readTime: '7 min', desc: 'A simple guide to understanding your soil composition and nutrients.' },
    { tag: 'Irrigation', title: 'Micro-Irrigation Systems: Drip vs Sprinkler', author: 'ICAR', date: 'Feb 6, 2026', readTime: '6 min', desc: 'Comparing the two most popular modern irrigation techniques.' },
    { tag: 'Livestock', title: 'Integrated Crop-Livestock Farming for Higher Income', author: 'Dr. Anand Patel', date: 'Feb 4, 2026', readTime: '9 min', desc: 'How combining crops and livestock can boost farm profitability.' },
    { tag: 'Finance', title: 'Kisan Credit Card: How to Apply and Benefits', author: 'NABARD', date: 'Feb 2, 2026', readTime: '4 min', desc: 'Step-by-step guide to getting the Kisan Credit Card scheme benefits.' },
];

const tagColorMap = {
    'Crop Science': 'badge-green', 'Finance': 'badge-amber', 'Technology': 'badge-blue',
    'Organic': 'badge-green', 'Market': 'badge-gray', 'Soil Health': 'badge-amber',
    'Irrigation': 'badge-blue', 'Livestock': 'badge-amber',
};

export default function Explore() {
    const [selected, setSelected] = useState('All');
    const [search, setSearch] = useState('');

    const filtered = articles.filter(a =>
        (selected === 'All' || a.tag === selected) &&
        (a.title.toLowerCase().includes(search.toLowerCase()) || a.author.toLowerCase().includes(search.toLowerCase()))
    );

    const user = JSON.parse(localStorage.getItem('agro_user') || 'null');

    return (
        <div style={{ paddingTop: user ? 0 : 'var(--navbar-height)' }}>
            {/* Header */}
            <div style={{ background: 'var(--surface-2)', borderBottom: '1px solid var(--border)', padding: '40px 40px 32px' }}>
                <div style={{ maxWidth: 1100, margin: '0 auto' }}>
                    <h1 className="page-title">Explore Content</h1>
                    <p className="page-subtitle" style={{ marginBottom: 24 }}>Browse farming knowledge, research, and expert guides</p>

                    {/* Search */}
                    <div style={{ position: 'relative', maxWidth: 520 }}>
                        <Search size={17} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                        <input
                            className="form-control"
                            placeholder="Search articles, topics, authors..."
                            style={{ paddingLeft: 44 }}
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div style={{ padding: '32px 40px', maxWidth: 1100, margin: '0 auto' }}>
                {/* Category Filter */}
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 28 }}>
                    {categories.map(c => (
                        <button
                            key={c}
                            onClick={() => setSelected(c)}
                            className={`btn btn-sm ${selected === c ? 'btn-primary' : 'btn-secondary'}`}
                        >
                            {c}
                        </button>
                    ))}
                </div>

                {/* Articles Grid */}
                <div className="grid-3">
                    {filtered.map((a, i) => (
                        <div key={i} className="resource-card">
                            <span className={`badge ${tagColorMap[a.tag] || 'badge-green'}`} style={{ marginBottom: 12 }}>{a.tag}</span>
                            <div className="resource-title">{a.title}</div>
                            <p style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginBottom: 14, lineHeight: 1.6 }}>{a.desc}</p>
                            <div className="resource-meta">
                                <span>✍️ {a.author}</span>
                                <span>⏱ {a.readTime}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className="empty-state">
                        <div style={{ fontSize: '3rem', marginBottom: 12 }}>🔍</div>
                        <h3>No articles found</h3>
                        <p>Try a different search term or category.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
