import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard, Leaf, BookOpen, Users, BarChart3,
    MessageSquare, Compass, FileText, ShieldCheck, Sprout,
    FlaskConical, Settings, TrendingUp, Globe,
} from 'lucide-react';

const navsByRole = {
    admin: [
        { to: '/admin', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
        { to: '/admin/manage-content', icon: <FileText size={18} />, label: 'Manage Content' },
        { to: '/admin/users', icon: <Users size={18} />, label: 'User Management' },
        { to: '/admin/reports', icon: <BarChart3 size={18} />, label: 'Reports & Analytics' },
    ],
    farmer: [
        { to: '/farmer', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
        { to: '/farmer/resources', icon: <BookOpen size={18} />, label: 'Resources' },
        { to: '/farmer/initiatives', icon: <Sprout size={18} />, label: 'Initiatives' },
        { to: '/discussions', icon: <MessageSquare size={18} />, label: 'Discussions' },
        { to: '/explore', icon: <Compass size={18} />, label: 'Explore' },
    ],
    expert: [
        { to: '/expert', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
        { to: '/expert/create-content', icon: <FileText size={18} />, label: 'Create Content' },
        { to: '/expert/guidance', icon: <FlaskConical size={18} />, label: 'Guidance Panel' },
        { to: '/discussions', icon: <MessageSquare size={18} />, label: 'Discussions' },
    ],
    public: [
        { to: '/home', icon: <Globe size={18} />, label: 'Home' },
        { to: '/explore', icon: <Compass size={18} />, label: 'Explore' },
        { to: '/discussions', icon: <MessageSquare size={18} />, label: 'Discussions' },
    ],
};

export default function Sidebar({ role }) {
    const navs = navsByRole[role] || navsByRole.public;

    return (
        <aside style={{
            position: 'fixed',
            left: 0, top: 0, bottom: 0,
            width: 'var(--sidebar-width)',
            background: 'var(--surface-2)',
            borderRight: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 200,
            padding: '0 0 20px',
            overflowY: 'auto',
        }}>
            {/* Logo */}
            <div style={{
                padding: '24px 20px 20px',
                borderBottom: '1px solid var(--border)',
                marginBottom: 16,
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                        width: 40, height: 40,
                        background: 'linear-gradient(135deg, var(--green-600), var(--green-400))',
                        borderRadius: 12,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1.2rem',
                    }}>🌿</div>
                    <div>
                        <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.15rem', color: 'var(--green-400)' }}>
                            AgroConnect
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', letterSpacing: '0.04em' }}>
                            FARMING PLATFORM
                        </div>
                    </div>
                </div>
            </div>

            {/* Nav Links */}
            <nav style={{ flex: 1, padding: '0 12px' }}>
                <div style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-dim)', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0 10px', marginBottom: 10 }}>
                    Navigation
                </div>
                {navs.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === '/admin' || item.to === '/farmer' || item.to === '/expert'}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            padding: '11px 14px',
                            borderRadius: 10,
                            marginBottom: 4,
                            textDecoration: 'none',
                            fontSize: '0.88rem',
                            fontWeight: isActive ? 700 : 500,
                            color: isActive ? 'var(--green-300)' : 'var(--text-dim)',
                            background: isActive ? 'rgba(34, 197, 94, 0.1)' : 'transparent',
                            borderLeft: isActive ? '3px solid var(--green-500)' : '3px solid transparent',
                            transition: 'all 0.2s',
                        })}
                    >
                        {item.icon}
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            <div style={{
                margin: '0 12px',
                padding: '14px',
                background: 'rgba(34,197,94,0.06)',
                borderRadius: 12,
                border: '1px solid var(--border)',
            }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', lineHeight: 1.5 }}>
                    🌾 <strong style={{ color: 'var(--text-muted)' }}>FSAD-PS17</strong><br />
                    Inspire society about farming
                </div>
            </div>
        </aside>
    );
}
