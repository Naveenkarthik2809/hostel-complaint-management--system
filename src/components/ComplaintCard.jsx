import React from 'react';
import '../styles/ComplaintCard.css';

function ComplaintCard({ complaint, showStudent = false }) {
  const getStatusClass = (status) => {
    switch (status) {
      case 'Pending': return 'status-pending';
      case 'In Progress': return 'status-in-progress';
      case 'Completed': return 'status-completed';
      default: return '';
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Water': '💧',
      'Electrical': '⚡',
      'Internet': '📶',
      'Cleaning': '🧹',
      'Furniture': '🪑'
    };
    return icons[category] || '🔧';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="complaint-card">
      <div className="complaint-header">
        <div className="complaint-id-section">
          <span className="category-icon">{getCategoryIcon(complaint.category)}</span>
          <div>
            <span className="complaint-id">{complaint.id}</span>
            <span className="complaint-category">{complaint.category}</span>
          </div>
        </div>
        <span className={`status-badge ${getStatusClass(complaint.status)}`}>
          {complaint.status}
        </span>
      </div>

      {showStudent && (
        <div className="complaint-student">
          <strong>{complaint.studentName}</strong> - Room {complaint.room}
        </div>
      )}

      <div className="complaint-description">
        {complaint.description}
      </div>

      <div className="complaint-meta">
        <div className="meta-item">
          <span className="meta-label">Created:</span>
          <span className="meta-value">{formatDate(complaint.createdAt)}</span>
        </div>
        {complaint.assignedStaff && (
          <div className="meta-item">
            <span className="meta-label">Assigned to:</span>
            <span className="meta-value">{complaint.assignedStaff}</span>
          </div>
        )}
      </div>

      {complaint.remarks && (
        <div className="complaint-remarks">
          <strong>Remarks:</strong> {complaint.remarks}
        </div>
      )}
    </div>
  );
}

export default ComplaintCard;
