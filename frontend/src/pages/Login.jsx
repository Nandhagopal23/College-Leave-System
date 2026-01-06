import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [role, setRole] = useState('student'); // student or faculty
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:8080/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: e.target[0].value, password: e.target[1].value })
            });

            if (response.ok) {
                const user = await response.json();
                localStorage.setItem('user', JSON.stringify(user));
                if (user.role === 'STUDENT') {
                    navigate('/student');
                } else {
                    navigate('/faculty');
                }
            } else {
                alert('Invalid credentials! (Try student@college.edu / password)');
            }
        } catch (err) {
            console.error(err);
            alert('Login failed. Ensure backend is running.');
        }
    };

    return (
        <div className="login-container" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '80vh'
        }}>
            <div className="glass-panel animate-slide-up" style={{
                padding: '2.5rem',
                maxWidth: '400px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem'
            }}>
                <div style={{ textAlign: 'center' }}>
                    <h2 className="heading-lg" style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>Welcome Back</h2>
                    <p style={{ color: 'var(--color-text-muted)' }}>Enter your credentials to access the portal</p>
                </div>

                <div style={{
                    display: 'flex',
                    background: 'rgba(255,255,255,0.5)',
                    padding: '0.25rem',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '1rem'
                }}>
                    <button
                        onClick={() => setRole('student')}
                        style={{
                            flex: 1,
                            padding: '0.5rem',
                            borderRadius: 'var(--radius-sm)',
                            background: role === 'student' ? 'white' : 'transparent',
                            color: role === 'student' ? 'var(--color-primary)' : 'var(--color-text-muted)',
                            fontWeight: 600,
                            boxShadow: role === 'student' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
                        }}
                    >
                        Student
                    </button>
                    <button
                        onClick={() => setRole('faculty')}
                        style={{
                            flex: 1,
                            padding: '0.5rem',
                            borderRadius: 'var(--radius-sm)',
                            background: role === 'faculty' ? 'white' : 'transparent',
                            color: role === 'faculty' ? 'var(--color-primary)' : 'var(--color-text-muted)',
                            fontWeight: 600,
                            boxShadow: role === 'faculty' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
                        }}
                    >
                        Faculty
                    </button>
                </div>

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>Email Address</label>
                        <input
                            type="email"
                            placeholder="you@college.edu"
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid #e2e8f0',
                                background: 'rgba(255,255,255,0.8)'
                            }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid #e2e8f0',
                                background: 'rgba(255,255,255,0.8)'
                            }}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', width: '100%', padding: '0.75rem' }}>
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
