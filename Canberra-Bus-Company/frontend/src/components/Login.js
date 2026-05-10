import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { login } from '../services/api';
import './Login.css'; // Assuming you have some CSS for styling

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const history = useHistory();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await login({ email, password });
            if (response.token) {
                const { role } = response;
                if (role === 'Admin') {
                    history.push('/admin-dashboard');
                } else if (role === 'Driver') {
                    history.push('/driver-dashboard');
                } else {
                    history.push('/user-dashboard');
                }
            }
        } catch (err) {
            setError('Invalid email or password');
        }
    };

    return (
        <div className="login-container">
            <h2>Canberra Bus Company</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Password:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                {error && <div className="error">{error}</div>}
                <button type="submit">Login</button>
                <div className="links">
                    <a href="/forgot-password">Forgot Password?</a>
                    <a href="/register">Register</a>
                </div>
            </form>
        </div>
    );
};

export default Login;
