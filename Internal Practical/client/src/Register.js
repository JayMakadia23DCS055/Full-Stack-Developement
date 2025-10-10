import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const { username, email, password } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/users/register', formData);
      alert('Registration successful');
      navigate('/login');
    } catch (error) {
      console.error(error?.response?.data || error.message);
      alert(error?.response?.data?.message || 'Error during registration');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Create account</h2>
        <p className="subtitle">Join to access your dashboard</p>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Username</label>
            <input className="input" type="text" name="username" value={username} onChange={handleChange} placeholder="yourname" required />
          </div>
          <div className="field">
            <label>Email</label>
            <input className="input" type="email" name="email" value={email} onChange={handleChange} placeholder="you@example.com" required />
          </div>
          <div className="field">
            <label>Password</label>
            <input className="input" type="password" name="password" value={password} onChange={handleChange} placeholder="••••••••" required />
          </div>
          <button className="button" type="submit">Register</button>
        </form>
        <p className="muted" style={{ marginTop: 12 }}>
          Already have an account? <Link className="link" to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
