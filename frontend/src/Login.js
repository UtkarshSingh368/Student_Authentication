import React, { useState } from 'react';
import API from './api';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/login', { email, password });
            localStorage.setItem('token', res.data.token);
            alert("Login Successful!");
            navigate('/dashboard'); // Login ke baad yahan jayega
        } catch (err) { 
            alert("Login Failed: " + (err.response?.data?.msg || "Galt email ya password")); 
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: '50px auto', border: '1px solid #ccc', textAlign: 'center' }}>
            <h2>Student Login</h2>
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input type="email" placeholder="Email" required onChange={e => setEmail(e.target.value)} />
                <input type="password" placeholder="Password" required onChange={e => setPassword(e.target.value)} />
                <button type="submit" style={{ backgroundColor: '#007bff', color: 'white', padding: '10px' }}>Login</button>
            </form>
            <p>Account nahi hai? <Link to="/register">Register yahan karein</Link></p>
        </div>
    );
};

export default Login;