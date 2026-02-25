import { useState } from 'react';
import { Ban, CheckCircle, UserCheck, Search } from 'lucide-react';

const usersData = [
    { id: 1, name: 'Ravi Kumar', email: 'ravi@gmail.com', role: 'farmer', location: 'Punjab', status: 'Active', joined: 'Jan 10, 2026' },
    { id: 2, name: 'Dr. Meena Sharma', email: 'meena@iari.in', role: 'expert', location: 'Delhi', status: 'Active', joined: 'Dec 5, 2025' },
    { id: 3, name: 'Suresh Patel', email: 'suresh@outlook.com', role: 'farmer', location: 'Gujarat', status: 'Active', joined: 'Feb 1, 2026' },
    { id: 4, name: 'Anita Desai', email: 'anita@yahoo.com', role: 'public', location: 'Maharashtra', status: 'Suspended', joined: 'Jan 25, 2026' },
    { id: 5, name: 'Dr. Raj Nair', email: 'raj.nair@kau.in', role: 'expert', location: 'Kerala', status: 'Active', joined: 'Nov 15, 2025' },
    { id: 6, name: 'Priya Venkat', email: 'priya.v@gmail.com', role: 'farmer', location: 'Tamil Nadu', status: 'Active', joined: 'Feb 10, 2026' },
    { id: 7, name: 'Karan Mehta', email: 'karan@hotmail.com', role: 'public', location: 'Rajasthan', status: 'Pending', joined: 'Feb 20, 2026' },
];

const roleColors = { farmer: 'badge-green', expert: 'badge-amber', admin: 'badge-blue', public: 'badge-gray' };
const statusColors = { Active: 'badge-green', Suspended: 'badge-red', Pending: 'badge-amber' };

export default function UserManagement() {
    const [search, setSearch] = useState('');
    const [users, setUsers] = useState(usersData);
    const [roleFilter, setRoleFilter] = useState('All');

    const roles = ['All', 'farmer', 'expert', 'admin', 'public'];

    const filtered = users.filter(u =>
        (roleFilter === 'All' || u.role === roleFilter) &&
        (u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
    );

    const toggleStatus = (id) => {
        setUsers(prev => prev.map(u =>
            u.id === id ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u
        ));
    };

    return (
        <div>
            <h1 className="page-title">User Management</h1>
            <p className="page-subtitle">Monitor, approve, and manage all platform users</p>

            <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
                <div style={{ position: 'relative' }}>
                    <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                    <input className="form-control" style={{ paddingLeft: 38, maxWidth: 300 }} placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                {roles.map(r => (
                    <button key={r} onClick={() => setRoleFilter(r)} className={`btn btn-sm ${roleFilter === r ? 'btn-primary' : 'btn-secondary'}`}>
                        {r.charAt(0).toUpperCase() + r.slice(1)}
                    </button>
                ))}
            </div>

            <div className="data-table-wrap">
                <table className="data-table">
                    <thead>
                        <tr><th>#</th><th>Name</th><th>Email</th><th>Role</th><th>Location</th><th>Status</th><th>Joined</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {filtered.map((u, i) => (
                            <tr key={u.id}>
                                <td style={{ color: 'var(--text-dim)' }}>{i + 1}</td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <div className="avatar" style={{ background: 'var(--surface-3)', color: 'var(--green-400)', border: '1px solid var(--border)', fontSize: '0.8rem', width: 32, height: 32 }}>
                                            {u.name[0]}
                                        </div>
                                        <span style={{ fontWeight: 600 }}>{u.name}</span>
                                    </div>
                                </td>
                                <td style={{ color: 'var(--text-dim)', fontSize: '0.83rem' }}>{u.email}</td>
                                <td><span className={`badge ${roleColors[u.role]}`}>{u.role}</span></td>
                                <td style={{ color: 'var(--text-dim)', fontSize: '0.83rem' }}>📍 {u.location}</td>
                                <td><span className={`badge ${statusColors[u.status]}`}>{u.status}</span></td>
                                <td style={{ color: 'var(--text-dim)', fontSize: '0.82rem' }}>{u.joined}</td>
                                <td>
                                    <div style={{ display: 'flex', gap: 6 }}>
                                        <button className="btn btn-secondary btn-sm" title="Verify"><UserCheck size={13} /></button>
                                        <button
                                            className={`btn btn-sm ${u.status === 'Active' ? 'btn-danger' : 'btn-outline'}`}
                                            onClick={() => toggleStatus(u.id)}
                                            title={u.status === 'Active' ? 'Suspend' : 'Activate'}
                                        >
                                            {u.status === 'Active' ? <Ban size={13} /> : <CheckCircle size={13} />}
                                        </button>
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
