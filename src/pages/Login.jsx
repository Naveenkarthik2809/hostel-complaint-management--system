import React, { useState } from 'react';
import { mockUsers } from '../utils/mockData';
import '../styles/Login.css';

function Login({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: '',
    name: '',
    employeeId: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isLogin) {
      const user = mockUsers.find(
        u => u.email === formData.email && 
             u.password === formData.password && 
             u.role === formData.role
      );

      if (user) {
        onLogin(user);
      } else {
        setError('Invalid credentials or role mismatch');
      }
    } else {
      // Registration logic
      if (formData.role === 'warden' || formData.role === 'maintenance') {
        setSuccess('Registration request submitted! Awaiting admin approval.');
        setFormData({ email: '', password: '', role: '', name: '', employeeId: '' });
      }
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setSuccess('');
    setFormData({ email: '', password: '', role: '', name: '', employeeId: '' });
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="brand-section">
          <div className="logo">🏨</div>
          <h1 className="brand-title">Hostel Management</h1>
          <p className="brand-subtitle">{isLogin ? 'Welcome Back' : 'Join Our System'}</p>
        </div>

        <div className="auth-section">
          <div className="auth-tabs">
            <button 
              className={`tab ${isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button 
              className={`tab ${!isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(false)}
            >
              Register
            </button>
          </div>

          <form className="form-section" onSubmit={handleSubmit}>
            {!isLogin && (
              <>
                <div className="input-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="input-group">
                  <input
                    type="text"
                    name="employeeId"
                    placeholder="Employee ID (for staff)"
                    value={formData.employeeId}
                    onChange={handleChange}
                  />
                </div>
              </>
            )}

            <div className="input-group">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <select name="role" value={formData.role} onChange={handleChange} required>
                <option value="">Select Role</option>
                {isLogin ? (
                  <>
                    <option value="student">Student</option>
                    <option value="warden">Warden</option>
                    <option value="maintenance">Maintenance Staff</option>
                    <option value="admin">Admin</option>
                  </>
                ) : (
                  <>
                    <option value="warden">Warden</option>
                    <option value="maintenance">Maintenance Staff</option>
                  </>
                )}
              </select>
            </div>

            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}

            <button type="submit" className="btn-primary">
              {isLogin ? 'Sign In' : 'Register'}
            </button>
          </form>

          {!isLogin && (
            <div className="registration-info">
              <h4>Registration Guidelines:</h4>
              <div className="role-info">
                <div className="role-item">
                  <span className="role-badge student">Student</span>
                  <span>Account pre-created by college</span>
                </div>
                <div className="role-item">
                  <span className="role-badge warden">Warden</span>
                  <span>Admin creates account</span>
                </div>
                <div className="role-item">
                  <span className="role-badge staff">Staff</span>
                  <span>Register → Admin approval</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
