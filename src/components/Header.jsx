import React from 'react';
import { Bell, Search, LogOut, User } from 'lucide-react';
import './Header.css';

const Header = ({ user, onLogout }) => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="search-container">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="       Search students, teachers, classes..." 
            className="search-input"
          />
        </div>
      </div>
      
      <div className="header-right">
        <button className="header-btn">
          <Bell size={18} />
          <span className="notification-dot"></span>
        </button>
        
        <div className="user-menu">
          <div className="user-info">
            <div className="user-avatar">
              <User size={18} />
            </div>
            <div className="user-details">
              <span className="user-name">{user?.name || 'Administrator'}</span>
              <span className="user-role">{user?.role || 'Admin'}</span>
            </div>
          </div>
          <button className="logout-btn" onClick={onLogout}>
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
