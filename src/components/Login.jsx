import React, { useState } from 'react';
import { User, Eye, EyeOff } from 'lucide-react';
import './Login.css';

const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [forgotData, setForgotData] = useState({ email: '', newPassword: '', confirmPassword: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      const user = { name: 'Administrator', email: credentials.email, role: 'Admin' };
      onLogin(user);
      setIsLoading(false);
    }, 1000);
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    alert('Password reset successfully!');
    setIsForgotModalOpen(false);
    setForgotData({ email: '', newPassword: '', confirmPassword: '' });
  };

  return (
    <div className="login-container">
      {/* Login Card */}
      <div className="login-card">
        <div className="login-header">
          <div className="admin-icon">
            <User size={80} />
          </div>
          <h1>Admin Login</h1>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={credentials.email}
              onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
              placeholder="admin@school.edu"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="password-input">
              <input
                type={showPassword ? 'text' : 'password'}
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                placeholder="Enter your password"
                required
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="password-toggle">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="form-options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <button type="button" className="forgot-password-link" onClick={() => setIsForgotModalOpen(true)}>
              Forgot password?
            </button>
          </div>

          <button type="submit" disabled={isLoading} className="login-btn">
            {isLoading ? <div className="loading-spinner"></div> : 'Login'}
          </button>
        </form>
      </div>

      {/* Forgot Password Modal */}
      {isForgotModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Reset Password</h2>
            <form onSubmit={handleForgotSubmit}>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={forgotData.email}
                  onChange={(e) => setForgotData({ ...forgotData, email: e.target.value })}
                  placeholder="Your registered email"
                  required
                />
              </div>
              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  value={forgotData.newPassword}
                  onChange={(e) => setForgotData({ ...forgotData, newPassword: e.target.value })}
                  placeholder="New Password"
                  required
                />
              </div>
              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  value={forgotData.confirmPassword}
                  onChange={(e) => setForgotData({ ...forgotData, confirmPassword: e.target.value })}
                  placeholder="Confirm Password"
                  required
                />
              </div>
              <div className="button-group">
                <button type="submit">Reset Password</button>
                <button type="button" onClick={() => setIsForgotModalOpen(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
