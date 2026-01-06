
import { useEffect, useState } from 'react';

const FacultyDashboard = () => {
    const [requests, setRequests] = useState([]);

    useEffect(() => {
        fetch('http://localhost:8080/api/leaves')
            .then(res => res.json())
            .then(data => setRequests(data))
            .catch(err => console.error(err));
    }, []);

    const handleAction = async (id, status) => {
        try {
            const res = await fetch(`http://localhost:8080/api/leaves/${id}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            if (res.ok) {
                // Refresh list
                setRequests(requests.map(req => req.id === id ? { ...req, status } : req));
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <header>
                <h2 className="heading-lg">Faculty Portal</h2>
                <p style={{ color: 'var(--color-text-muted)' }}>Manage student leave requests</p>
            </header>

            <div className="glass-panel" style={{ padding: '2rem' }}>
                {requests.length === 0 ? (
                    <p>No requests found.</p>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {requests.map(req => (
                            <div key={req.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderBottom: '1px solid #eee' }}>
                                <div>
                                    <h4 style={{ fontWeight: 600 }}>{req.user.name} ({req.leaveType})</h4>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{req.startDate} to {req.endDate}</p>
                                    <p style={{ fontSize: '0.875rem' }}>Reason: {req.reason}</p>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    <span style={{ marginRight: '1rem', fontWeight: 600, color: req.status === 'APPROVED' ? 'green' : req.status === 'REJECTED' ? 'red' : 'orange' }}>
                                        {req.status}
                                    </span>
                                    {req.status === 'PENDING' && (
                                        <>
                                            <button onClick={() => handleAction(req.id, 'APPROVED')} className="btn" style={{ background: 'var(--color-success)', color: 'white', fontSize: '0.8rem' }}>Approve</button>
                                            <button onClick={() => handleAction(req.id, 'REJECTED')} className="btn" style={{ background: 'var(--color-danger)', color: 'white', fontSize: '0.8rem' }}>Reject</button>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FacultyDashboard;

