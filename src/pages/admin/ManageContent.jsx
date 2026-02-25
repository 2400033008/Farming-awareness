import { useState } from 'react';
import { Edit, Trash2, Eye, Plus } from 'lucide-react';

const contents = [
    { id: 1, title: 'Modern Techniques for Wheat Cultivation', category: 'Crop Science', author: 'Dr. Meena Sharma', status: 'Published', views: 1842, date: 'Feb 22, 2026' },
    { id: 2, title: 'Government Subsidies & Schemes for Farmers 2026', category: 'Finance', author: 'Agri Ministry', status: 'Published', views: 3210, date: 'Feb 18, 2026' },
    { id: 3, title: 'Drone-Assisted Irrigation: AI Revolution', category: 'Technology', author: 'TechFarm Labs', status: 'Published', views: 921, date: 'Feb 15, 2026' },
    { id: 4, title: 'Transitioning to Organic Farming', category: 'Organic', author: 'Dr. Raj Nair', status: 'Draft', views: 0, date: 'Feb 12, 2026' },
    { id: 5, title: 'Understanding MSP & Crop Returns', category: 'Market', author: 'Market Watch', status: 'Published', views: 2144, date: 'Feb 10, 2026' },
    { id: 6, title: 'Soil Testing Basics Guide', category: 'Soil', author: 'KVK Punjab', status: 'Under Review', views: 0, date: 'Feb 8, 2026' },
    { id: 7, title: 'Micro-Irrigation Systems Compared', category: 'Irrigation', author: 'ICAR', status: 'Published', views: 654, date: 'Feb 6, 2026' },
];

const statColors = { Published: 'badge-green', Draft: 'badge-gray', 'Under Review': 'badge-amber' };

export default function ManageContent() {
    const [search, setSearch] = useState('');
    const [items, setItems] = useState(contents);

    const filtered = items.filter(c =>
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.author.toLowerCase().includes(search.toLowerCase())
    );

    const handleDelete = (id) => setItems(prev => prev.filter(c => c.id !== id));

    return (
        <div>
            <h1 className="page-title">Manage Content</h1>
            <p className="page-subtitle">Review, edit, and control all platform content</p>

            <div style={{ display: 'flex', gap: 14, marginBottom: 24, alignItems: 'center' }}>
                <input
                    className="form-control"
                    style={{ maxWidth: 400 }}
                    placeholder="Search by title or author..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
                <button className="btn btn-primary"><Plus size={15} /> Add Content</button>
            </div>

            <div className="data-table-wrap">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Author</th>
                            <th>Status</th>
                            <th>Views</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((c, i) => (
                            <tr key={c.id}>
                                <td style={{ color: 'var(--text-dim)' }}>{i + 1}</td>
                                <td style={{ fontWeight: 600, maxWidth: 260 }}>{c.title}</td>
                                <td><span className="badge badge-green" style={{ fontSize: '0.72rem' }}>{c.category}</span></td>
                                <td style={{ color: 'var(--text-dim)', fontSize: '0.83rem' }}>{c.author}</td>
                                <td><span className={`badge ${statColors[c.status]}`}>{c.status}</span></td>
                                <td style={{ color: c.views > 0 ? 'var(--green-400)' : 'var(--text-dim)' }}>{c.views.toLocaleString()}</td>
                                <td style={{ color: 'var(--text-dim)', fontSize: '0.82rem' }}>{c.date}</td>
                                <td>
                                    <div style={{ display: 'flex', gap: 6 }}>
                                        <button className="btn btn-secondary btn-sm" title="Preview"><Eye size={13} /></button>
                                        <button className="btn btn-secondary btn-sm" title="Edit"><Edit size={13} /></button>
                                        <button className="btn btn-danger btn-sm" title="Delete" onClick={() => handleDelete(c.id)}><Trash2 size={13} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
