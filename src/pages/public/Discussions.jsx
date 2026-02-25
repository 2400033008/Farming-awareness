import { useState } from 'react';
import { MessageSquare, ThumbsUp, Eye, Plus } from 'lucide-react';

const threads = [
    { avatar: 'R', avatarBg: '#166534', name: 'Ravi Kumar', time: '2h ago', tag: 'Irrigation', title: 'Best time to irrigate wheat in Rabi season?', desc: 'I have a 5-acre field in Haryana. When is the best time window for irrigation during the Rabi season to maximize yield?', likes: 24, views: 142, replies: 8 },
    { avatar: 'S', avatarBg: '#1e40af', name: 'Suresh Patel', time: '5h ago', tag: 'Market', title: 'Where to sell organic produce at fair prices?', desc: 'Transitioned to organic last year. Looking for direct buyers or mandis that give fair MSP for certified organic produce.', likes: 31, views: 208, replies: 15 },
    { avatar: 'A', avatarBg: '#92400e', name: 'Anita Desai', time: '1d ago', tag: 'Pest Control', title: 'Aphid infestation on mustard crop – natural remedies?', desc: 'Seeing aphid damage on my mustard crop. Any organic pest control methods that don\'t harm beneficial insects?', likes: 18, views: 95, replies: 6 },
    { avatar: 'M', avatarBg: '#7c3aed', name: 'Dr. Mohan Singh', time: '1d ago', tag: 'Soil', title: 'How to improve clay soil structure for better drainage?', desc: 'Heavy clay soil is causing waterlogging in part of my field. Looking for practical and cost-effective solutions.', likes: 45, views: 312, replies: 22 },
    { avatar: 'P', avatarBg: '#065f46', name: 'Priya Venkat', time: '2d ago', tag: 'Seeds', title: 'High-yield paddy varieties for Tamil Nadu?', desc: 'Looking for recommendations on paddy varieties that perform well in Tamil Nadu\'s coastal climate with saline conditions.', likes: 12, views: 76, replies: 4 },
    { avatar: 'K', avatarBg: '#1d4ed8', name: 'Karan Mehta', time: '3d ago', tag: 'Finance', title: 'PM-KISAN installment still not received – what to do?', desc: 'My PM-KISAN 16th installment is overdue. I have checked land records. Has anyone else faced this and resolved it?', likes: 56, views: 451, replies: 31 },
];

const tagColorMap = { Irrigation: 'badge-blue', Market: 'badge-amber', 'Pest Control': 'badge-green', Soil: 'badge-amber', Seeds: 'badge-green', Finance: 'badge-amber' };

export default function Discussions() {
    const [showForm, setShowForm] = useState(false);
    const user = JSON.parse(localStorage.getItem('agro_user') || 'null');

    return (
        <div style={{ paddingTop: user ? 0 : 'var(--navbar-height)' }}>
            <div style={{ background: 'var(--surface-2)', borderBottom: '1px solid var(--border)', padding: '40px 40px 28px' }}>
                <div style={{ maxWidth: 900, margin: '0 auto' }}>
                    <div className="section-header">
                        <div>
                            <h1 className="page-title">Community Discussions</h1>
                            <p className="page-subtitle" style={{ marginBottom: 0 }}>Ask questions, share experiences, learn together</p>
                        </div>
                        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                            <Plus size={16} /> New Thread
                        </button>
                    </div>
                </div>
            </div>

            <div style={{ padding: '28px 40px', maxWidth: 900, margin: '0 auto' }}>
                {/* New Thread Form */}
                {showForm && (
                    <div className="glass-card fade-in" style={{ padding: 24, marginBottom: 28 }}>
                        <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, marginBottom: 18, color: 'var(--text-primary)' }}>Start a New Discussion</h3>
                        <div className="form-group">
                            <label className="form-label">Topic / Question Title</label>
                            <input className="form-control" placeholder="e.g. Best fertilizer for cotton crop?" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Details</label>
                            <textarea className="form-control" placeholder="Provide more context to get better answers..." />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Category</label>
                            <select className="form-control">
                                {['Irrigation', 'Market', 'Pest Control', 'Soil', 'Seeds', 'Finance', 'Technology', 'Other'].map(c => (
                                    <option key={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                        <div style={{ display: 'flex', gap: 12 }}>
                            <button className="btn btn-primary">Post Thread</button>
                            <button className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                        </div>
                    </div>
                )}

                {/* Threads */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {threads.map((t, i) => (
                        <div key={i} className="thread-card fade-in">
                            <div className="avatar" style={{ background: t.avatarBg, color: 'white', width: 44, height: 44, fontSize: '1rem' }}>
                                {t.avatar}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                                    <span className={`badge ${tagColorMap[t.tag] || 'badge-green'}`}>{t.tag}</span>
                                    <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>{t.name} · {t.time}</span>
                                </div>
                                <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 6, fontFamily: 'Outfit, sans-serif' }}>{t.title}</div>
                                <p style={{ fontSize: '0.84rem', color: 'var(--text-dim)', lineHeight: 1.6, marginBottom: 14 }}>{t.desc}</p>
                                <div style={{ display: 'flex', gap: 20 }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--text-dim)', cursor: 'pointer' }}>
                                        <ThumbsUp size={14} /> {t.likes}
                                    </span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                                        <Eye size={14} /> {t.views}
                                    </span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--green-400)', cursor: 'pointer' }}>
                                        <MessageSquare size={14} /> {t.replies} replies
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
