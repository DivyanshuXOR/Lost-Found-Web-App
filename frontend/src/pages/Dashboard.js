import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {user.name}!</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card" onClick={() => navigate('/report-lost')}>
          <div className="card-icon">📋</div>
          <h2>Report Lost Item</h2>
          <p>Lost something? Report it here and we'll help you find it</p>
        </div>

        <div className="dashboard-card" onClick={() => navigate('/report-found')}>
          <div className="card-icon">🔍</div>
          <h2>Report Found Item</h2>
          <p>Found something? Submit it to the Lost & Found department</p>
        </div>

        <div className="dashboard-card" onClick={() => navigate('/gallery')}>
          <div className="card-icon">🖼️</div>
          <h2>Items Gallery</h2>
          <p>Browse found items submitted to the department and claim yours</p>
        </div>

        <div className="dashboard-card" onClick={() => navigate('/help-us-find')}>
          <div className="card-icon">🆘</div>
          <h2>Help Us Find</h2>
          <p>See lost items and help others find their belongings</p>
        </div>

        <div className="dashboard-card" onClick={() => navigate('/my-items')}>
          <div className="card-icon">📦</div>
          <h2>My Items</h2>
          <p>View your reported items and claims</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
