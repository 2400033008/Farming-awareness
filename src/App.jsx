import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

// Layout
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Auth
import Login from './pages/Login';
import Register from './pages/Register';

// Public
import Home from './pages/public/Home';
import Explore from './pages/public/Explore';
import Discussions from './pages/public/Discussions';

// Farmer
import FarmerDashboard from './pages/farmer/FarmerDashboard';
import Resources from './pages/farmer/Resources';
import Initiatives from './pages/farmer/Initiatives';

// Expert
import ExpertDashboard from './pages/expert/ExpertDashboard';
import CreateContent from './pages/expert/CreateContent';
import GuidancePanel from './pages/expert/GuidancePanel';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageContent from './pages/admin/ManageContent';
import UserManagement from './pages/admin/UserManagement';
import Reports from './pages/admin/Reports';

function ProtectedLayout({ children }) {
    const user = JSON.parse(localStorage.getItem('agro_user') || 'null');
    if (!user) return <Navigate to="/login" replace />;
    return (
        <div className="app-layout">
            <Sidebar role={user.role} />
            <div style={{ flex: 1 }}>
                <Navbar user={user} />
                <div className="main-content">
                    <div className="page-container">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}

function PublicLayout({ children }) {
    const user = JSON.parse(localStorage.getItem('agro_user') || 'null');
    return (
        <div className="app-layout">
            {user && <Sidebar role={user.role} />}
            <div style={{ flex: 1 }}>
                {user && <Navbar user={user} />}
                {!user && <PublicNav />}
                <div className={user ? 'main-content' : ''}>
                    {children}
                </div>
            </div>
        </div>
    );
}

function PublicNav() {
    return (
        <nav style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
            height: 'var(--navbar-height)',
            background: 'rgba(15, 31, 23, 0.9)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 32px',
        }}>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.3rem', color: 'var(--green-400)' }}>
                🌿 AgroConnect
            </span>
            <div style={{ display: 'flex', gap: 12 }}>
                <a href="/" className="btn btn-secondary btn-sm">Home</a>
                <a href="/explore" className="btn btn-secondary btn-sm">Explore</a>
                <a href="/discussions" className="btn btn-secondary btn-sm">Forum</a>
                <a href="/login" className="btn btn-primary btn-sm">Login</a>
            </div>
        </nav>
    );
}

export default function App() {
    const user = JSON.parse(localStorage.getItem('agro_user') || 'null');

    const getRoleHome = (role) => {
        if (role === 'admin') return '/admin';
        if (role === 'farmer') return '/farmer';
        if (role === 'expert') return '/expert';
        return '/home';
    };

    return (
        <BrowserRouter>
            <Routes>
                {/* Auth */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Public */}
                <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
                <Route path="/home" element={<PublicLayout><Home /></PublicLayout>} />
                <Route path="/explore" element={<PublicLayout><Explore /></PublicLayout>} />
                <Route path="/discussions" element={<PublicLayout><Discussions /></PublicLayout>} />

                {/* Farmer */}
                <Route path="/farmer" element={<ProtectedLayout><FarmerDashboard /></ProtectedLayout>} />
                <Route path="/farmer/resources" element={<ProtectedLayout><Resources /></ProtectedLayout>} />
                <Route path="/farmer/initiatives" element={<ProtectedLayout><Initiatives /></ProtectedLayout>} />

                {/* Expert */}
                <Route path="/expert" element={<ProtectedLayout><ExpertDashboard /></ProtectedLayout>} />
                <Route path="/expert/create-content" element={<ProtectedLayout><CreateContent /></ProtectedLayout>} />
                <Route path="/expert/guidance" element={<ProtectedLayout><GuidancePanel /></ProtectedLayout>} />

                {/* Admin */}
                <Route path="/admin" element={<ProtectedLayout><AdminDashboard /></ProtectedLayout>} />
                <Route path="/admin/manage-content" element={<ProtectedLayout><ManageContent /></ProtectedLayout>} />
                <Route path="/admin/users" element={<ProtectedLayout><UserManagement /></ProtectedLayout>} />
                <Route path="/admin/reports" element={<ProtectedLayout><Reports /></ProtectedLayout>} />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}
