import React, { useState } from 'react';
import Header from '../components/Header';
import ComplaintCard from '../components/ComplaintCard';
import '../styles/Dashboard.css';

function MaintenanceDashboard({ user, complaints, onLogout, onUpdateComplaint }) {
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [status, setStatus] = useState('');
  const [notes, setNotes] = useState('');

  const handleUpdate = () => {
    if (selectedComplaint) {
      onUpdateComplaint(selectedComplaint.id, {
        status: status,
        remarks: notes,
        completedAt: status === 'Completed' ? new Date().toISOString() : null
      });
      setSelectedComplaint(null);
      setStatus('');
      setNotes('');
    }
  };

  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === 'Pending').length,
    inProgress: complaints.filter(c => c.status === 'In Progress').length,
    completed: complaints.filter(c => c.status === 'Completed').length
  };

  return (
    <div className="dashboard">
      <Header user={user} onLogout={onLogout} />
      
      <div className="container">
        <div className="welcome-section">
          <h2 className="welcome-title">Maintenance Dashboard 🔧</h2>
          <p className="welcome-subtitle">Your assigned tasks and work progress</p>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{stats.total}</div>
              <div className="stat-label">Assigned Tasks</div>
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
          <h3 className="section-title">📋 Your Assigned Tasks</h3>
          
          {complaints.length > 0 ? (
            <div className="complaints-grid">
              {complaints.map(complaint => (
                <div key={complaint.id}>
                  <ComplaintCard complaint={complaint} showStudent={true} />
                  {complaint.status !== 'Completed' && (
                    <button 
                      className="btn btn-primary" 
                      style={{width: '100%', marginTop: '10px'}}
                      onClick={() => {
                        setSelectedComplaint(complaint);
                        setStatus(complaint.status);
                        setNotes(complaint.remarks || '');
                      }}
                    >
                      Update Status
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">✅</div>
              <p>No tasks assigned yet</p>
            </div>
          )}
        </div>
      </div>

      {selectedComplaint && (
        <div className="modal-overlay" onClick={() => setSelectedComplaint(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Update Task - {selectedComplaint.id}</h3>
              <button className="close-btn" onClick={() => setSelectedComplaint(null)}>×</button>
            </div>
            <div className="complaint-details">
              <p><strong>Category:</strong> {selectedComplaint.category}</p>
              <p><strong>Student:</strong> {selectedComplaint.studentName}</p>
              <p><strong>Room:</strong> {selectedComplaint.room}</p>
              <p><strong>Issue:</strong> {selectedComplaint.description}</p>
            </div>
            <div className="form-group">
              <label>Work Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div className="form-group">
              <label>Completion Notes</label>
              <textarea 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add work details or completion notes"
              />
            </div>
            <button className="btn btn-success" style={{width: '100%'}} onClick={handleUpdate}>
              Update Task
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MaintenanceDashboard;
