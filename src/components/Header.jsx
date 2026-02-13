import React from 'react';
import '../styles/Header.css';

function Header({ user, onLogout }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <div className="header-logo">🏢</div>
          <div className="header-title">
            <h1>Hostel Management</h1>
            <p>{user.role.charAt(0).toUpperCase() + user.role.slice(1)} Portal</p>
          </div>
        </div>
        <div className="header-right">
          <div className="user-info">
            <span className="user-name">{user.name}</span>
            {user.room && <span className="user-room">Room {user.room}</span>}
          </div>
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </div>
      </div>
    </header>
  );
}

export default Header;
