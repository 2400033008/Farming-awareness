import { CheckCircle, Clock, Users } from 'lucide-react';

const initiatives = [
    { title: 'Farmer-to-Consumer Direct Link Program', sector: 'Market', status: 'Active', participants: 1240, lead: 'NAFED', deadline: 'Mar 31, 2026', desc: 'Connect directly with urban consumers, bypass middlemen, and earn better prices through the online marketplace.' },
    { title: 'Organic Farming Cluster Initiative', sector: 'Organic', status: 'Active', participants: 874, lead: 'APEDA', deadline: 'Jun 30, 2026', desc: 'Join a certified organic cluster for collective certification benefits and premium market access.' },
    { title: 'Crop Insurance Awareness Drive', sector: 'Finance', status: 'Registering', participants: 3100, lead: 'PMFBY', deadline: 'Mar 15, 2026', desc: 'Enroll in Pradhan Mantri Fasal Bima Yojana before Kharif 2026 sowing season.' },
    { title: 'Drone Technology Adoption Program', sector: 'Technology', status: 'Upcoming', participants: 0, lead: 'IARI', deadline: 'Apr 1, 2026', desc: 'Free training and subsidized rental of drones for precision spraying and field mapping.' },
    { title: 'Water Conservation & Micro-Irrigation Scheme', sector: 'Irrigation', status: 'Active', participants: 2300, lead: 'State Govt.', deadline: 'Dec 31, 2026', desc: '90% subsidy for drip and sprinkler systems for marginal farmers under PMKSY.' },
];

const statusBadge = { Active: 'badge-green', Registering: 'badge-amber', Upcoming: 'badge-blue' };
const sectorColors = { Market: 'badge-gray', Organic: 'badge-green', Finance: 'badge-amber', Technology: 'badge-blue', Irrigation: 'badge-blue' };

export default function Initiatives() {
    return (
        <div>
            <h1 className="page-title">Farming Initiatives</h1>
            <p className="page-subtitle">Government and sector programs you can join to grow your farm</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {initiatives.map((ini, i) => (
                    <div key={i} className="glass-card fade-in" style={{ padding: '24px 28px' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20 }}>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', gap: 10, marginBottom: 10, flexWrap: 'wrap' }}>
                                    <span className={`badge ${sectorColors[ini.sector] || 'badge-green'}`}>{ini.sector}</span>
                                    <span className={`badge ${statusBadge[ini.status]}`}>{ini.status}</span>
                                    <span style={{ fontSize: '0.76rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                        🏛️ {ini.lead}
                                    </span>
                                </div>
                                <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: 8 }}>{ini.title}</div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.7, marginBottom: 14 }}>{ini.desc}</p>
                                <div style={{ display: 'flex', gap: 24, fontSize: '0.82rem', color: 'var(--text-dim)' }}>
                                    <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}><Users size={14} /> {ini.participants.toLocaleString()} participants</span>
                                    <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}><Clock size={14} /> Deadline: {ini.deadline}</span>
                                </div>
                            </div>
                            <div style={{ flexShrink: 0 }}>
                                {ini.status === 'Active' && <button className="btn btn-primary">Join Now</button>}
                                {ini.status === 'Registering' && <button className="btn btn-outline">Register</button>}
                                {ini.status === 'Upcoming' && <button className="btn btn-secondary" disabled>Coming Soon</button>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
