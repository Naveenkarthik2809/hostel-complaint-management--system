import React, { useState } from 'react';
import Header from '../components/Header';
import '../styles/Dashboard.css';

function AdminDashboard({ user, complaints, onLogout }) {
  const [pendingApprovals, setPendingApprovals] = useState([
    { id: 1, name: 'John Smith', role: 'maintenance', email: 'john@hostel.com', employeeId: 'EMP001' },
    { id: 2, name: 'Sarah Wilson', role: 'warden', email: 'sarah@hostel.com', employeeId: 'EMP002' }
  ]);
  const [message, setMessage] = useState('');

  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === 'Pending').length,
    inProgress: complaints.filter(c => c.status === 'In Progress').length,
    completed: complaints.filter(c => c.status === 'Completed').length
  };

  const handleApprove = (id) => {
    const user = pendingApprovals.find(u => u.id === id);
    setPendingApprovals(pendingApprovals.filter(u => u.id !== id));
    setMessage(`${user.name} has been approved as ${user.role}`);
    setTimeout(() => setMessage(''), 3000);
  };

  const handleReject = (id) => {
    const user = pendingApprovals.find(u => u.id === id);
    setPendingApprovals(pendingApprovals.filter(u => u.id !== id));
    setMessage(`${user.name}'s application has been rejected`);
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="dashboard">
      <Header user={user} onLogout={onLogout} />
      
      <div className="container">
        <div className="welcome-section">
          <div className="welcome-header">
            <div>
              <h2 className="welcome-title">Admin Dashboard 👨‍💼</h2>
              <p className="welcome-subtitle">Manage system operations and approvals</p>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{stats.total}</div>
              <div className="stat-label">Total Complaints</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.pending}</div>
              <div className="stat-label">Pending</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.inProgress}</div>
              <div className="stat-label">In Progress</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.completed}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
        </div>

        <div className="section">
          <div className="section-header">
            <h3 className="section-title">👥 Pending Approvals</h3>
          </div>

          {message && <div className="success-message">{message}</div>}

          <div className="approvals-grid">
            {pendingApprovals.length > 0 ? (
              pendingApprovals.map(user => (
                <div key={user.id} className="approval-card">
                  <div className="approval-info">
                    <h4>{user.name}</h4>
                    <p>Role: {user.role}</p>
                    <p>Email: {user.email}</p>
                    <p>ID: {user.employeeId}</p>
                  </div>
                  <div className="approval-actions">
                    <button 
                      className="btn btn-success"
                      onClick={() => handleApprove(user.id)}
                    >
                      Approve
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleReject(user.id)}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <div className="empty-icon">✅</div>
                <p>No pending approvals</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;