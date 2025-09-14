import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  User,
  GraduationCap, 
  BookOpen, 
  Calendar, 
  BarChart3 
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ currentPage, setCurrentPage }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'teachers', label: 'Parents', icon: User },
    { id: 'classes', label: 'Classes', icon: Calendar },
    { id: 'attendance', label: 'Attendance', icon: BarChart3 },
    { id: 'grades', label: 'Grades', icon: GraduationCap },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <GraduationCap size={32} />
          <h2>Gurukul</h2>
        </div>
      
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => setCurrentPage(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
