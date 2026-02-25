import { useState } from 'react';
import { Save, Eye } from 'lucide-react';

const categories = ['Crop Science', 'Soil Health', 'Irrigation', 'Pest Control', 'Organic', 'Finance', 'Technology', 'Livestock'];

export default function CreateContent() {
    const [form, setForm] = useState({ title: '', category: 'Crop Science', summary: '', content: '', tags: '' });
    const [saved, setSaved] = useState(false);

    const handleSave = (e) => {
        e.preventDefault();
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div>
            <h1 className="page-title">Create Educational Content</h1>
            <p className="page-subtitle">Share your expertise with thousands of farmers across India</p>

            <div className="grid-2-1" style={{ gap: 28 }}>
                <form onSubmit={handleSave}>
                    <div className="glass-card" style={{ padding: 28 }}>
                        <div className="form-group">
                            <label className="form-label">Article Title *</label>
                            <input className="form-control" placeholder="e.g. Modern Approach to Drip Irrigation in Arid Zones" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
                        </div>

                        <div className="grid-2">
                            <div className="form-group">
                                <label className="form-label">Category *</label>
                                <select className="form-control" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                                    {categories.map(c => <option key={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Tags (comma separated)</label>
                                <input className="form-control" placeholder="wheat, rabi, irrigation" value={form.tags} onChange={e => setForm(f => ({ ...f, tags: e.target.value }))} />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Summary (shown in listing)</label>
                            <textarea className="form-control" style={{ minHeight: 80 }} placeholder="Brief description of what this article covers..." value={form.summary} onChange={e => setForm(f => ({ ...f, summary: e.target.value }))} />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Full Content *</label>
                            <textarea className="form-control" style={{ minHeight: 280 }} placeholder="Write your detailed article here. You can use plain text with paragraph breaks..." value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} />
                        </div>

                        {saved && (
                            <div style={{ color: 'var(--green-400)', fontSize: '0.85rem', marginBottom: 14, padding: '10px 14px', background: 'rgba(34,197,94,0.08)', borderRadius: 8, border: '1px solid rgba(34,197,94,0.2)' }}>
                                ✅ Article saved as draft successfully!
                            </div>
                        )}

                        <div style={{ display: 'flex', gap: 12 }}>
                            <button type="submit" className="btn btn-primary"><Save size={15} /> Save Draft</button>
                            <button type="button" className="btn btn-secondary"><Eye size={15} /> Preview</button>
                            <button type="button" className="btn btn-outline">🚀 Publish</button>
                        </div>
                    </div>
                </form>

                {/* Tips */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div className="glass-card" style={{ padding: 22 }}>
                        <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, marginBottom: 12, color: 'var(--text-primary)' }}>📝 Writing Tips</div>
                        {[
                            'Use simple language – many farmers have primary education',
                            'Add practical examples from real farm scenarios',
                            'Break content into short paragraphs for readability',
                            'Include seasonal relevance (Kharif/Rabi)',
                            'Mention government schemes when applicable',
                        ].map((tip, i) => (
                            <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, fontSize: '0.83rem', color: 'var(--text-dim)', lineHeight: 1.5 }}>
                                <span style={{ color: 'var(--green-400)', flexShrink: 0 }}>✓</span>
                                {tip}
                            </div>
                        ))}
                    </div>

                    <div className="glass-card" style={{ padding: 22 }}>
                        <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, marginBottom: 12, color: 'var(--text-primary)' }}>📊 Your Stats</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 2 }}>
                            <div>📄 24 articles published</div>
                            <div>👁 85,240 total views</div>
                            <div>⭐ 4.9 avg. rating</div>
                            <div>💬 312 comments received</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
