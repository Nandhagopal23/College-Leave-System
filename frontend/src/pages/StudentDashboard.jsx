import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

const StudentDashboard = () => {
    const [leaves, setLeaves] = useState([]);
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        const fetchLeaves = async () => {
            if (!user) return;
            try {
                const res = await fetch(`http://localhost:8080/api/leaves/user/${user.id}`);
                if (res.ok) {
                    const data = await res.json();
                    setLeaves(data);
                }
            } catch (err) {
                console.error("Failed to fetch leaves", err);
            }
        };
        fetchLeaves();
    }, [user]);

    const total = leaves.length;
    const pending = leaves.filter(l => l.status === 'PENDING').length;
    const approved = leaves.filter(l => l.status === 'APPROVED').length;
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 className="heading-lg">My Dashboard</h2>
                    <p style={{ color: 'var(--color-text-muted)' }}>Computer Science • Year 3</p>
                </div>
                <Link to="/apply" className="btn btn-primary">
                    + New Leave Request
                </Link>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <div className="glass-panel animate-slide-up delay-100" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Leaves</h3>
                    <p style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--color-primary)' }}>{total}</p>
                </div>
                <div className="glass-panel animate-slide-up delay-200" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pending</h3>
                    <p style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--color-warning)' }}>{pending}</p>
                </div>
                <div className="glass-panel animate-slide-up delay-300" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Approved</h3>
                    <p style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--color-success)' }}>{approved}</p>
                </div>
            </div>

            <div className="glass-panel animate-slide-up delay-300" style={{ padding: '2rem' }}>
                <h3 className="heading-lg" style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Recent Applications</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid #e2e8f0', textAlign: 'left' }}>
                            <th style={{ padding: '1rem 0', color: 'var(--color-text-muted)', fontWeight: 600 }}>Type</th>
                            <th style={{ padding: '1rem 0', color: 'var(--color-text-muted)', fontWeight: 600 }}>Dates</th>
                            <th style={{ padding: '1rem 0', color: 'var(--color-text-muted)', fontWeight: 600 }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leaves.map((leave) => (
                            <tr key={leave.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                <td style={{ padding: '1rem 0' }}>{leave.leaveType}</td>
                                <td style={{ padding: '1rem 0' }}>{leave.startDate} to {leave.endDate}</td>
                                <td style={{ padding: '1rem 0' }}>
                                    <span style={{
                                        background: leave.status === 'APPROVED' ? '#ecfdf5' : leave.status === 'PENDING' ? '#fffbeb' : '#fef2f2',
                                        color: leave.status === 'APPROVED' ? 'var(--color-success)' : leave.status === 'PENDING' ? 'var(--color-warning)' : 'var(--color-danger)',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '999px',
                                        fontSize: '0.875rem',
                                        fontWeight: 600
                                    }}>
                                        {leave.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentDashboard;
