import React from 'react';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  Calendar,
  TrendingUp,
  Clock,
  Award,
  AlertTriangle
} from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Students',
      value: '1,247',
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Total Teachers',
      value: '89',
      change: '+3%',
      trend: 'up',
      icon: GraduationCap,
      color: 'green'
    },
    {
      title: 'Active Classes',
      value: '42',
      change: '0%',
      trend: 'stable',
      icon: BookOpen,
      color: 'purple'
    },
    {
      title: 'Attendance Rate',
      value: '94.2%',
      change: '+2.1%',
      trend: 'up',
      icon: Clock,
      color: 'orange'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'enrollment',
      message: 'New student Sarah Johnson enrolled in Grade 10',
      time: '2 minutes ago',
      icon: Users
    },
    {
      id: 2,
      type: 'grade',
      message: 'Mathematics test scores updated for Grade 9A',
      time: '15 minutes ago',
      icon: BookOpen
    },
    {
      id: 3,
      type: 'attendance',
      message: 'Daily attendance marked for all classes',
      time: '1 hour ago',
      icon: Clock
    },
    {
      id: 4,
      type: 'alert',
      message: 'Low attendance alert for Grade 8B',
      time: '2 hours ago',
      icon: AlertTriangle
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Parent-Teacher Conference',
      date: 'March 15, 2024',
      time: '9 AM - 5 PM',
      type: 'conference'
    },
    {
      id: 2,
      title: 'Science Fair',
      date: 'March 20, 2024',
      time: '10 AM - 4 PM',
      type: 'event'
    },
    {
      id: 3,
      title: 'Mid-Term Examinations',
      date: 'March 25, 2024',
      time: 'All Day',
      type: 'exam'
    }
  ];

  return (
    <div className="dashboard fade-in">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's what's happening at your school today.</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`stat-card ${stat.color}`}>
              <div className="stat-icon">
                <Icon size={24} />
              </div>
              <div className="stat-content">
                <h3>{stat.value}</h3>
                <p>{stat.title}</p>
                <div className={`stat-change ${stat.trend}`}>
                  <TrendingUp size={14} />
                  <span>{stat.change}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-content">
        <div className="activity-section">
          <div className="card">
            <div className="card-header">
              <h2>Recent Activities</h2>
              <p>Latest updates from your school</p>
            </div>
            <div className="activity-list">
              {recentActivities.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="activity-item">
                    <div className={`activity-icon ${activity.type}`}>
                      <Icon size={16} />
                    </div>
                    <div className="activity-content">
                      <p>{activity.message}</p>
                      <span className="activity-time">{activity.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="events-section">
          <div className="card">
            <div className="card-header">
              <h2>Upcoming Events</h2>
              <p>Important dates and deadlines</p>
            </div>
            <div className="events-list">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="event-item">
                  <div className={`event-type ${event.type}`}>
                    <Calendar size={16} />
                  </div>
                  <div className="event-content">
                    <h4>{event.title}</h4>
                    <p>{event.date}</p>
                    <span>{event.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
