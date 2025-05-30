import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', password: '', is_patient: true, is_doctor: false });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post('http://127.0.0.1:8000/api/auth/register/', formData);
        navigate('/login');  // Go to login after registration
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name="username" onChange={handleChange} placeholder="Username" required />
            <input type="password" name="password" onChange={handleChange} placeholder="Password" required />
            <label>
                <input type="checkbox" name="is_doctor" onChange={handleChange} />
                Doctor
            </label>
            <label>
                <input type="checkbox" name="is_patient" checked={!formData.is_doctor} readOnly />
                Patient
            </label>
            <button type="submit">Register</button>
        </form>
    );
};

export default Register;
