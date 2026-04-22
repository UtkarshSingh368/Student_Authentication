import React, { useState } from 'react';
import API from './api';

const Register = () => {
    const [user, setUser] = useState({ name: '', email: '', password: '', course: '' });
    const handleReg = async (e) => {
        e.preventDefault();
        try {
            await API.post('/register', user);
            alert("Registration Done! Login page pe jao.");
        } catch (err) { alert("Error: " + err.response.data.msg); }
    };
    return (
        <div style={{padding: '20px'}}>
            <h2>Register</h2>
            <form onSubmit={handleReg}>
                <input type="text" placeholder="Name" onChange={e => setUser({...user, name: e.target.value})} /><br/>
                <input type="email" placeholder="Email" onChange={e => setUser({...user, email: e.target.value})} /><br/>
                <input type="password" placeholder="Password" onChange={e => setUser({...user, password: e.target.value})} /><br/>
                <input type="text" placeholder="Course" onChange={e => setUser({...user, course: e.target.value})} /><br/>
                <button type="submit">Register</button>
            </form>
        </div>
    );
};
export default Register;