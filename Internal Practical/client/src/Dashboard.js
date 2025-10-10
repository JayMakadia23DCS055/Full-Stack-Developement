import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) return;
    axios
      .get('http://localhost:5000/api/users/me', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUser(res.data))
      .catch(() => {
        localStorage.removeItem('authToken');
        navigate('/login');
      });
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem('authToken');
    navigate('/login');
  };

  return (
    <>
      <div className="nav">
        <div className="nav-brand">MERN Auth</div>
        <div className="nav-actions">
          <button className="button" onClick={logout} style={{ width: 'auto', padding: '8px 12px' }}>Logout</button>
        </div>
      </div>
      <div className="container">
        <div className="card" style={{ maxWidth: 560 }}>
          <h2 className="title">Dashboard</h2>
          {user ? (
            <div>
              <p className="subtitle" style={{ marginBottom: 16 }}>You are signed in.</p>
              <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', rowGap: 8 }}>
                <div className="muted">Username</div>
                <div>{user.username}</div>
                <div className="muted">Email</div>
                <div>{user.email}</div>
              </div>
            </div>
          ) : (
            <p>Loading...</p>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
