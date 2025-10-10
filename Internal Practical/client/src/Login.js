import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const { email, password } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/users/login', formData);
      alert('Login successful');
      localStorage.setItem('authToken', response.data.token);
      navigate('/dashboard');
    } catch (error) {
      console.error(error?.response?.data || error.message);
      alert(error?.response?.data?.message || 'Invalid credentials');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Welcome back</h2>
        <p className="subtitle">Login to access your dashboard</p>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Email</label>
            <input className="input" type="email" name="email" value={email} onChange={handleChange} placeholder="you@example.com" required />
          </div>
          <div className="field">
            <label>Password</label>
            <input className="input" type="password" name="password" value={password} onChange={handleChange} placeholder="••••••••" required />
          </div>
          <button className="button" type="submit">Login</button>
        </form>
        <p className="muted" style={{ marginTop: 12 }}>
          Don&apos;t have an account? <Link className="link" to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
