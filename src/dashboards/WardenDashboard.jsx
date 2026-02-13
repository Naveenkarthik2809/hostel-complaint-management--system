import React, { useState } from 'react';
import Header from '../components/Header';
import ComplaintCard from '../components/ComplaintCard';
import { mockStaff, categories, statusOptions } from '../utils/mockData';
import '../styles/Dashboard.css';

function WardenDashboard({ user, complaints, onLogout, onUpdateComplaint }) {
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [assignStaff, setAssignStaff] = useState('');
  const [updateStatus, setUpdateStatus] = useState('');
  const [remarks, setRemarks] = useState('');

  const handleUpdate = () => {
    if (selectedComplaint) {
      onUpdateComplaint(selectedComplaint.id, {
        assignedStaff: assignStaff || selectedComplaint.assignedStaff,
        status: updateStatus || selectedComplaint.status,
        remarks: remarks || selectedComplaint.remarks
      });
      setSelectedComplaint(null);
      setAssignStaff('');
      setUpdateStatus('');
      setRemarks('');
    }
  };

  const filteredComplaints = complaints.filter(c => {
    const categoryMatch = filterCategory === 'All' || c.category === filterCategory;
    const statusMatch = filterStatus === 'All' || c.status === filterStatus;
    return categoryMatch && statusMatch;
  });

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
          <h2 className="welcome-title">Warden Dashboard 👨‍💼</h2>
          <p className="welcome-subtitle">Monitor and manage all hostel complaints</p>

          <div className="stats-grid">
            <div className="stat-card stat-primary">
              <div className="stat-number">{stats.total}</div>
              <div className="stat-label">Total Complaints</div>
            </div>
            <div className="stat-card stat-warning">
              <div className="stat-number">{stats.pending}</div>
              <div className="stat-label">Pending</div>
            </div>
            <div className="stat-card stat-info">
              <div className="stat-number">{stats.inProgress}</div>
              <div className="stat-label">In Progress</div>
            </div>
            <div className="stat-card stat-success">
              <div className="stat-number">{stats.completed}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
        </div>

        <div className="section">
          <div className="section-header">
            <h3 className="section-title">🔧 All Complaints</h3>
            <div className="filter-group">
              <select 
                className="filter-select"
                value={filterCategory} 
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="All">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <select 
                className="filter-select"
                value={filterStatus} 
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="All">All Status</option>
                {statusOptions.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="complaints-grid">
            {filteredComplaints.map(complaint => (
              <div key={complaint.id}>
                <ComplaintCard complaint={complaint} showStudent={true} />
                <button 
                  className="btn btn-secondary" 
                  style={{width: '100%', marginTop: '10px'}}
                  onClick={() => {
                    setSelectedComplaint(complaint);
                    setAssignStaff(complaint.assignedStaff || '');
                    setUpdateStatus(complaint.status);
                    setRemarks(complaint.remarks || '');
                  }}
                >
                  Manage Complaint
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedComplaint && (
        <div className="modal-overlay" onClick={() => setSelectedComplaint(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Manage Complaint - {selectedComplaint.id}</h3>
              <button className="close-btn" onClick={() => setSelectedComplaint(null)}>×</button>
            </div>
            <div className="form-group">
              <label>Assign Staff</label>
              <select value={assignStaff} onChange={(e) => setAssignStaff(e.target.value)}>
                <option value="">Select staff member</option>
                {mockStaff.map(staff => (
                  <option key={staff.id} value={staff.name}>
                    {staff.name} - {staff.specialization}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Update Status</label>
              <select value={updateStatus} onChange={(e) => setUpdateStatus(e.target.value)}>
                {statusOptions.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Remarks</label>
              <textarea 
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Add remarks or notes"
              />
            </div>
            <button className="btn btn-primary" style={{width: '100%'}} onClick={handleUpdate}>
              Update Complaint
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default WardenDashboard;
