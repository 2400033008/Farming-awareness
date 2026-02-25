import { useState } from 'react';
import { BookOpen, Download, Filter } from 'lucide-react';

const resources = [
    { title: 'PM-KISAN Scheme Q1 2026 Disbursement Guidelines', tag: 'Finance', type: 'PDF', size: '1.2 MB', date: 'Feb 22, 2026', desc: 'Complete guide on eligibility, amount, and distribution timeline.' },
    { title: 'Kharif Crop Sowing Advisory – February Update', tag: 'Crop Science', type: 'Advisory', size: '840 KB', date: 'Feb 20, 2026', desc: 'District-wise sowing schedule and recommended varieties for Kharif 2026.' },
    { title: 'Soil Health Card Download & Interpretation Guide', tag: 'Soil', type: 'Guide', size: '2.1 MB', date: 'Feb 17, 2026', desc: 'How to read your Soil Health Card and act on recommendations.' },
    { title: 'Drone Spraying Subsidy for Small & Marginal Farmers', tag: 'Technology', type: 'Circular', size: '450 KB', date: 'Feb 14, 2026', desc: 'State and central subsidy details for drone purchase/rental.' },
    { title: 'Organic Certification Process – NPOP Guidelines 2026', tag: 'Organic', type: 'PDF', size: '3.4 MB', date: 'Feb 10, 2026', desc: 'Step-by-step certification process under National Programme for Organic Production.' },
    { title: 'Integrated Pest Management for Rabi Crops', tag: 'Pest Control', type: 'Manual', size: '1.8 MB', date: 'Feb 6, 2026', desc: 'Low-cost biological and chemical IPM strategies for wheat, mustard, and gram.' },
];

const tagColors = { Finance: 'badge-amber', 'Crop Science': 'badge-green', Soil: 'badge-amber', Technology: 'badge-blue', Organic: 'badge-green', 'Pest Control': 'badge-green' };
const categories = ['All', 'Finance', 'Crop Science', 'Soil', 'Technology', 'Organic', 'Pest Control'];

export default function Resources() {
    const [selected, setSelected] = useState('All');
    const filtered = selected === 'All' ? resources : resources.filter(r => r.tag === selected);

    return (
        <div>
            <h1 className="page-title">Resources & Opportunities</h1>
            <p className="page-subtitle">Government schemes, advisories, and guides tailored for farmers</p>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 28 }}>
                {categories.map(c => (
                    <button key={c} onClick={() => setSelected(c)} className={`btn btn-sm ${selected === c ? 'btn-primary' : 'btn-secondary'}`}>{c}</button>
                ))}
            </div>

            <div className="grid-2">
                {filtered.map((r, i) => (
                    <div key={i} className="resource-card fade-in">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                            <span className={`badge ${tagColors[r.tag] || 'badge-green'}`}>{r.tag}</span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', background: 'var(--surface-3)', padding: '3px 10px', borderRadius: 6 }}>{r.type}</span>
                        </div>
                        <div className="resource-title">{r.title}</div>
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginBottom: 16, lineHeight: 1.6 }}>{r.desc}</p>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div className="resource-meta">
                                <span>📅 {r.date}</span>
                                <span>📄 {r.size}</span>
                            </div>
                            <button className="btn btn-secondary btn-sm"><Download size={13} /> Download</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
