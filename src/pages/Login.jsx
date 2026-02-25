import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '', role: 'farmer' });
    const [error, setError] = useState('');

    const roles = [
        { id: 'admin', icon: '🛡️', label: 'Admin' },
        { id: 'farmer', icon: '🌾', label: 'Farmer' },
        { id: 'expert', icon: '🔬', label: 'Agri Expert' },
        { id: 'public', icon: '🌍', label: 'Public' },
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.email || !form.password) { setError('Please fill in all fields.'); return; }

        const user = {
            name: form.email.split('@')[0].replace(/\./g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
            email: form.email,
            role: form.role,
        };
        localStorage.setItem('agro_user', JSON.stringify(user));

        const redirects = { admin: '/admin', farmer: '/farmer', expert: '/expert', public: '/home' };
        navigate(redirects[form.role] || '/home');
    };

    return (
        <div className="auth-page">
            <div className="auth-card fade-in">
                <div className="auth-logo">
                    <div className="auth-logo-text">🌿 AgroConnect</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: 4 }}>Farming Platform – FSAD-PS17</div>
                </div>

                <h2 className="auth-title">Welcome Back</h2>
                <p className="auth-subtitle">Sign in to access your portal</p>

                <form onSubmit={handleSubmit}>
                    {/* Role Selection */}
                    <div style={{ marginBottom: 22 }}>
                        <div className="form-label">Select Your Role</div>
                        <div className="role-grid">
                            {roles.map(r => (
                                <label className="role-option" key={r.id}>
                                    <input
                                        type="radio"
                                        name="role"
                                        value={r.id}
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

                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            id="login-email"
                            className="form-control"
                            type="email"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            id="login-password"
                            className="form-control"
                            type="password"
                            placeholder="••••••••"
                            value={form.password}
                            onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                        />
                    </div>

                    {error && (
                        <div style={{ color: '#f87171', fontSize: '0.83rem', marginBottom: 14, padding: '10px 14px', background: 'rgba(239,68,68,0.08)', borderRadius: 8, border: '1px solid rgba(239,68,68,0.2)' }}>
                            {error}
                        </div>
                    )}

                    <button id="login-submit" type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                        Sign In to {roles.find(r => r.id === form.role)?.label} Portal
                    </button>
                </form>

                <div className="auth-footer">
                    Don't have an account?{' '}
                    <Link to="/register">Create one</Link>
                </div>

                {/* Demo credentials reminder */}
                <div style={{ marginTop: 20, padding: '12px 14px', background: 'rgba(34,197,94,0.06)', borderRadius: 10, border: '1px solid var(--border)', fontSize: '0.78rem', color: 'var(--text-dim)' }}>
                    💡 <strong style={{ color: 'var(--text-muted)' }}>Demo:</strong> Enter any email &amp; password, select a role to explore.
                </div>
            </div>
        </div>
    );
}
