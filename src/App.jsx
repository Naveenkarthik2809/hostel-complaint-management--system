import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import StudentDashboard from './dashboards/StudentDashboard.jsx';
import WardenDashboard from './dashboards/WardenDashboard.jsx';
import MaintenanceDashboard from './dashboards/MaintenanceDashboard.jsx';
import AdminDashboard from './dashboards/AdminDashboard.jsx';
import { mockComplaints } from './utils/mockData';
import './styles/App.css';

function App() {
  const [user, setUser] = useState(null);
  const [complaints, setComplaints] = useState(mockComplaints);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const addComplaint = (complaint) => {
    setComplaints([complaint, ...complaints]);
  };

  const updateComplaint = (complaintId, updates) => {
    setComplaints(complaints.map(c => 
      c.id === complaintId ? { ...c, ...updates } : c
    ));
  };

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={user ? <Navigate to={`/${user.role}`} /> : <Login onLogin={handleLogin} />} 
        />
        <Route 
          path="/student" 
          element={
            user && user.role === 'student' ? (
              <StudentDashboard 
                user={user} 
                complaints={complaints.filter(c => c.studentId === user.id)}
                onLogout={handleLogout}
                onAddComplaint={addComplaint}
              />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route 
          path="/warden" 
          element={
            user && user.role === 'warden' ? (
              <WardenDashboard 
                user={user} 
                complaints={complaints}
                onLogout={handleLogout}
                onUpdateComplaint={updateComplaint}
              />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route 
          path="/maintenance" 
          element={
            user && user.role === 'maintenance' ? (
              <MaintenanceDashboard 
                user={user} 
                complaints={complaints.filter(c => c.assignedStaff === user.name)}
                onLogout={handleLogout}
                onUpdateComplaint={updateComplaint}
              />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route 
          path="/admin" 
          element={
            user && user.role === 'admin' ? (
              <AdminDashboard 
                user={user} 
                complaints={complaints}
                onLogout={handleLogout}
              />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
