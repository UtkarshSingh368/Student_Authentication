import React, { useState, useEffect } from 'react';
import API from './api';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [course, setCourse] = useState('');
    const [passwords, setPasswords] = useState({ oldPass: '', newPass: '' });
    const navigate = useNavigate();

    const handleUpdateCourse = async () => {
        try {
            await API.put('/update-course', { course });
            alert("Course updated!");
        } catch (err) { alert("Update failed"); }
    };

    const handleUpdatePassword = async () => {
        try {
            await API.put('/update-password', passwords);
            alert("Password updated!");
        } catch (err) { alert("Error: " + err.response.data.msg); }
    };

    const logout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Student Dashboard</h1>
            <button onClick={logout} style={{background: 'red', color: 'white'}}>Logout</button>
            <hr />
            <h3>Update Course</h3>
            <input type="text" placeholder="New Course" onChange={(e) => setCourse(e.target.value)} />
            <button onClick={handleUpdateCourse}>Update Course</button>
            <hr />
            <h3>Update Password</h3>
            <input type="password" placeholder="Old Password" onChange={(e) => setPasswords({...passwords, oldPass: e.target.value})} /><br/>
            <input type="password" placeholder="New Password" onChange={(e) => setPasswords({...passwords, newPass: e.target.value})} /><br/>
            <button onClick={handleUpdatePassword}>Update Password</button>
        </div>
    );
};
export default Dashboard;