import React, { useState } from 'react';
import { 
  Calendar, 
  Search, 
  Filter, 
  Download,
  Users,
  CheckCircle,
  XCircle,
  Clock 
} from 'lucide-react';

const Attendance = () => {
  const [attendanceRecords, setAttendanceRecords] = useState([
    {
      id: 1,
      studentId: 'S001',
      studentName: 'John Smith',
      class: '10A',
      date: '2024-03-13',
      status: 'present',
      timeIn: '08:00'
    },
    {
      id: 2,
      studentId: 'S002',
      studentName: 'Sarah Johnson',
      class: '9B',
      date: '2024-03-13',
      status: 'late',
      timeIn: '09:00',
      remarks: 'Traffic delay'
    },
    {
      id: 3,
      studentId: 'S003',
      studentName: 'Emily Davis',
      class: '11A',
      date: '2024-03-13',
      status: 'absent',
      remarks: 'Sick leave'
    }
  ]);

  const [selectedDate, setSelectedDate] = useState('2024-03-13');
  const [selectedClass, setSelectedClass] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRecords = attendanceRecords.filter(record => {
    const matchesDate = record.date === selectedDate;
    const matchesClass = selectedClass === '' || record.class === selectedClass;
    const matchesSearch = record.studentName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDate && matchesClass && matchesSearch;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present': return <CheckCircle size={16} className="status-icon present" />;
      case 'absent': return <XCircle size={16} className="status-icon absent" />;
      case 'late': return <Clock size={16} className="status-icon late" />;
      default: return null;
    }
  };

  const getAttendanceStats = () => {
    const total = filteredRecords.length;
    const present = filteredRecords.filter(r => r.status === 'present').length;
    const absent = filteredRecords.filter(r => r.status === 'absent').length;
    const late = filteredRecords.filter(r => r.status === 'late').length;
    const attendanceRate = total > 0 ? ((present + late) / total * 100).toFixed(1) : '0';

    return { total, present, absent, late, attendanceRate };
  };

  const stats = getAttendanceStats();

  return (
    <div className="attendance fade-in">
      <div className="page-header">
        <h1>Attendance</h1>
        <p>Track and manage student attendance</p>
        <button className="btn btn-primary">
          <Users size={18} /> Mark Attendance
        </button>
      </div>

      <div className="attendance-stats">
        <div className="stat-card present">
          <div className="stat-icon"><CheckCircle size={24} /></div>
          <div className="stat-content">
            <h3>{stats.present}</h3>
            <p>Present</p>
          </div>
        </div>

        <div className="stat-card late">
          <div className="stat-icon"><Clock size={24} /></div>
          <div className="stat-content">
            <h3>{stats.late}</h3>
            <p>Late</p>
          </div>
        </div>

        <div className="stat-card absent">
          <div className="stat-icon"><XCircle size={24} /></div>
          <div className="stat-content">
            <h3>{stats.absent}</h3>
            <p>Absent</p>
          </div>
        </div>

        <div className="stat-card rate">
          <div className="stat-icon"><Users size={24} /></div>
          <div className="stat-content">
            <h3>{stats.attendanceRate}%</h3>
            <p>Attendance Rate</p>
          </div>
        </div>
      </div>

      <div className="attendance-controls">
        <div className="date-class-filters">
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              className="form-control"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Class</label>
            <select
              className="form-control form-select"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              <option value="">All Classes</option>
              <option value="9A">9A</option>
              <option value="9B">9B</option>
              <option value="10A">10A</option>
              <option value="10B">10B</option>
              <option value="11A">11A</option>
              <option value="11B">11B</option>
            </select>
          </div>
        </div>

        <div className="search-actions">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="action-buttons">
            <button className="btn btn-secondary"><Filter size={16} /> Filter</button>
            <button className="btn btn-secondary"><Download size={16} /> Export</button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Attendance Records</h2>
          {selectedDate && (
            <p>Attendance for {new Date(selectedDate).toLocaleDateString('en-US', {
              weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
            })}</p>
          )}
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Class</th>
                <th>Status</th>
                <th>Time In</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map(record => (
                <tr key={record.id}>
                  <td>
                    <div className="student-info">
                      <div className="student-avatar">{record.studentName.charAt(0)}</div>
                      <div>
                        <div className="student-name">{record.studentName}</div>
                        <div className="student-id">{record.studentId}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="class-badge">{record.class}</span></td>
                  <td>
                    <div className="status-cell">
                      {getStatusIcon(record.status)}
                      <span className={`status-badge status-${record.status}`}>{record.status}</span>
                    </div>
                  </td>
                  <td><span className="time-in">{record.timeIn || '-'}</span></td>
                  <td><span className="remarks">{record.remarks || '-'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
