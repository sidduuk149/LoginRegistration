import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="nav-brand">SecureAuth App</div>
        <div className="nav-user">
          <span className="user-name">{user?.username}</span>
          <span className="user-role">({user?.role})</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </nav>

      <main className="dashboard-main">
        <div className="welcome-card">
          <h1>Welcome, {user?.username}!</h1>
          <p>You have successfully logged in to the secure dashboard.</p>
        </div>

        <div className="info-grid">
          <div className="info-card">
            <h3>Account Information</h3>
            <div className="info-item">
              <span className="info-label">Username:</span>
              <span className="info-value">{user?.username}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email:</span>
              <span className="info-value">{user?.email}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Mobile:</span>
              <span className="info-value">{user?.mobile_number}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Role:</span>
              <span className="info-value role-badge">{user?.role}</span>
            </div>
          </div>

          <div className="info-card">
            <h3>Security Status</h3>
            <div className="security-status">
              <div className="status-item">
                <span className="status-icon">🔒</span>
                <span className="status-text">Authenticated</span>
              </div>
              <div className="status-item">
                <span className="status-icon">✓</span>
                <span className="status-text">JWT Token Active</span>
              </div>
              <div className="status-item">
                <span className="status-icon">🛡️</span>
                <span className="status-text">Role-Based Access</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
