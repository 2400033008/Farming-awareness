import { useNavigate } from 'react-router-dom';
import { Bell, LogOut, User } from 'lucide-react';

const roleColors = {
    admin: { bg: 'rgba(167,139,250,0.15)', color: '#c4b5fd', label: 'Admin' },
    farmer: { bg: 'rgba(34,197,94,0.15)', color: '#4ade80', label: 'Farmer' },
    expert: { bg: 'rgba(217,119,6,0.15)', color: '#fbbf24', label: 'Expert' },
    public: { bg: 'rgba(59,130,246,0.15)', color: '#60a5fa', label: 'Public' },
};

export default function Navbar({ user }) {
    const navigate = useNavigate();
    const rc = roleColors[user?.role] || roleColors.public;

    const handleLogout = () => {
        localStorage.removeItem('agro_user');
        navigate('/login');
    };

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 'var(--sidebar-width)',
            right: 0,
            height: 'var(--navbar-height)',
            background: 'rgba(15, 31, 23, 0.92)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 28px',
            zIndex: 100,
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{
                    background: rc.bg,
                    color: rc.color,
                    padding: '4px 14px',
                    borderRadius: 20,
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    border: `1px solid ${rc.color}30`,
                }}>
                    {rc.label} Portal
                </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                {/* Notification */}
                <button style={{
                    width: 38, height: 38,
                    border: '1px solid var(--border)',
                    borderRadius: 10,
                    background: 'var(--surface-3)',
                    color: 'var(--text-muted)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'var(--transition)',
                }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--green-500)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                    <Bell size={17} />
                    <span style={{
                        position: 'absolute', top: 6, right: 6,
                        width: 7, height: 7,
                        background: 'var(--green-400)',
                        borderRadius: '50%',
                    }} />
                </button>

                {/* User info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                        width: 36, height: 36,
                        borderRadius: '50%',
                        background: rc.bg,
                        border: `2px solid ${rc.color}50`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: rc.color,
                        fontWeight: 700,
                        fontSize: '0.9rem',
                    }}>
                        {user?.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                            {user?.name || 'User'}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>{user?.email || ''}</div>
                    </div>
                </div>

                {/* Logout */}
                <button
                    onClick={handleLogout}
                    className="btn btn-secondary btn-sm"
                    style={{ gap: 6 }}
                >
                    <LogOut size={14} /> Logout
                </button>
            </div>
        </nav>
    );
}
