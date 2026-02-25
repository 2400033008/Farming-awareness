import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'farmer', location: '' });
    const [error, setError] = useState('');

    const roles = [
        { id: 'admin', icon: '🛡️', label: 'Admin' },
        { id: 'farmer', icon: '🌾', label: 'Farmer' },
        { id: 'expert', icon: '🔬', label: 'Agri Expert' },
        { id: 'public', icon: '🌍', label: 'Public' },
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.password) { setError('Please fill in all required fields.'); return; }
        const user = { name: form.name, email: form.email, role: form.role, location: form.location };
        localStorage.setItem('agro_user', JSON.stringify(user));
        const redirects = { admin: '/admin', farmer: '/farmer', expert: '/expert', public: '/home' };
        navigate(redirects[form.role] || '/home');
    };

    return (
        <div className="auth-page">
            <div className="auth-card fade-in" style={{ maxWidth: 500 }}>
                <div className="auth-logo">
                    <div className="auth-logo-text">🌿 AgroConnect</div>
                </div>

                <h2 className="auth-title">Create Account</h2>
                <p className="auth-subtitle">Join the farming community</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Select Your Role</label>
                        <div className="role-grid">
                            {roles.map(r => (
                                <label className="role-option" key={r.id}>
                                    <input type="radio" name="role" value={r.id}
                                        checked={form.role === r.id}
                                        onChange={() => setForm(f => ({ ...f, role: r.id }))}
                                    />
                                    <div className="role-box">
                                        <span className="role-icon">{r.icon}</span>
                                        <span className="role-name">{r.label}</span>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="grid-2">
                        <div className="form-group">
                            <label className="form-label">Full Name *</label>
                            <input className="form-control" placeholder="Ravi Kumar" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Location</label>
                            <input className="form-control" placeholder="Punjab, India" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Email Address *</label>
                        <input className="form-control" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password *</label>
                        <input className="form-control" type="password" placeholder="••••••••" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
                    </div>

                    {error && (
                        <div style={{ color: '#f87171', fontSize: '0.83rem', marginBottom: 14, padding: '10px 14px', background: 'rgba(239,68,68,0.08)', borderRadius: 8, border: '1px solid rgba(239,68,68,0.2)' }}>
                            {error}
                        </div>
                    )}

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                        Create Account
                    </button>
                </form>

                <div className="auth-footer">
                    Already have an account? <Link to="/login">Sign in</Link>
                </div>
            </div>
        </div>
    );
}
