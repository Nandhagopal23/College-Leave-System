import { useNavigate } from 'react-router-dom';

const ApplyLeave = () => {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('user'));

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            userId: user.id,
            leaveType: e.target[0].value, // Directly use the value from the select
            startDate: e.target[1].value,
            endDate: e.target[2].value,
            reason: e.target[3].value
        };

        try {
            const res = await fetch('http://localhost:8080/api/leaves', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (res.ok) {
                alert('Leave Applied Successfully!');
                navigate('/student');
            } else {
                alert('Failed to apply.');
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <button onClick={() => navigate(-1)} style={{ marginBottom: '1rem', color: 'var(--color-text-muted)', background: 'none' }}>
                &larr; Back to Dashboard
            </button>

            <div className="glass-panel animate-slide-up" style={{ padding: '2rem' }}>
                <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>New Leave Request</h2>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Leave Type</label>
                        <select name="type" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }}>
                            <option value="CASUAL_LEAVE">Casual Leave</option>
                            <option value="SICK_LEAVE">Sick Leave</option>
                            <option value="ON_DUTY">On Duty</option>
                        </select>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>From Date</label>
                            <input name="startDate" type="date" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }} />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>To Date</label>
                            <input name="endDate" type="date" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }} />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Reason</label>
                        <textarea name="reason" rows="4" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }} placeholder="Please explain why you need leave..."></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ padding: '1rem' }}>Submit Application</button>
                </form>
            </div>
        </div>
    );
};

export default ApplyLeave;
