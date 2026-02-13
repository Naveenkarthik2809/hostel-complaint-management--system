import React, { useState } from 'react';
import Header from '../components/Header';
import ComplaintCard from '../components/ComplaintCard';
import { generateComplaintId, categories } from '../utils/mockData';
import '../styles/Dashboard.css';

function StudentDashboard({ user, complaints, onLogout, onAddComplaint }) {
  const [showModal, setShowModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All');
  const [formData, setFormData] = useState({
    category: '',
    description: '',
    image: null
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newComplaint = {
      id: generateComplaintId(),
      studentId: user.id,
      studentName: user.name,
      room: user.room,
      category: formData.category,
      description: formData.description,
      status: 'Pending',
      assignedStaff: null,
      createdAt: new Date().toISOString(),
      image: formData.image,
      remarks: ''
    };
    onAddComplaint(newComplaint);
    setFormData({ category: '', description: '', image: null });
    setShowModal(false);
  };

  const filteredComplaints = filterStatus === 'All' 
    ? complaints 
    : complaints.filter(c => c.status === filterStatus);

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
          <div className="welcome-header">
            <div>
              <h2 className="welcome-title">Welcome Back, {user.name}! 👋</h2>
              <p className="welcome-subtitle">Manage your hostel services efficiently</p>
            </div>
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              + New Complaint
            </button>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{stats.total}</div>
              <div className="stat-label">Total Requests</div>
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
            <h3 className="section-title">📊 Your Complaints</h3>
            <div className="filter-buttons">
              {['All', 'Pending', 'In Progress', 'Completed'].map(status => (
                <button
                  key={status}
                  className={`filter-btn ${filterStatus === status ? 'active' : ''}`}
                  onClick={() => setFilterStatus(status)}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="complaints-grid">
            {filteredComplaints.length > 0 ? (
              filteredComplaints.map(complaint => (
                <ComplaintCard key={complaint.id} complaint={complaint} />
              ))
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📭</div>
                <p>No complaints found</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>🎫 New Service Request</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Service Category</label>
                <select 
                  value={formData.category} 
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  required
                >
                  <option value="">Select category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Describe the issue in detail"
                  required
                />
              </div>
              <div className="form-group">
                <label>Upload Image (Optional)</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => setFormData({...formData, image: e.target.files[0]?.name})}
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
                Submit Request
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentDashboard;
