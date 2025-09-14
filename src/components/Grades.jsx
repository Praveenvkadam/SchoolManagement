import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Download,
  BarChart3,
  TrendingUp,
  Award 
} from 'lucide-react';

const Grades = () => {
  const [grades, setGrades] = useState([
    {
      id: 1,
      studentId: 101,
      studentName: 'John Smith',
      class: '10A',
      subject: 'Mathematics',
      assessment: 'Mid-term Exam',
      score: 88,
      maxScore: 100,
      grade: 'A',
      date: '2024-03-10',
      teacher: 'Dr. Alice Williams'
    },
    {
      id: 2,
      studentId: 102,
      studentName: 'Sarah Johnson',
      class: '9B',
      subject: 'Physics',
      assessment: 'Lab Report',
      score: 95,
      maxScore: 100,
      grade: 'A+',
      date: '2024-03-12',
      teacher: 'Mr. David Brown'
    },
    {
      id: 3,
      studentId: 103,
      studentName: 'Emily Davis',
      class: '11A',
      subject: 'English',
      assessment: 'Essay Assignment',
      score: 82,
      maxScore: 100,
      grade: 'B+',
      date: '2024-03-11',
      teacher: 'Ms. Emma Thompson'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedClass, setSelectedClass] = useState('');

  const filteredGrades = grades.filter(grade => {
    const matchesSearch =
      grade.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      grade.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      grade.assessment.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === '' || grade.subject === selectedSubject;
    const matchesClass = selectedClass === '' || grade.class === selectedClass;
    return matchesSearch && matchesSubject && matchesClass;
  });

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A+':
      case 'A':
        return 'grade-a';
      case 'B+':
      case 'B':
        return 'grade-b';
      case 'C+':
      case 'C':
        return 'grade-c';
      default:
        return 'grade-d';
    }
  };

  const getClassAverage = () => {
    if (filteredGrades.length === 0) return 0;
    const total = filteredGrades.reduce(
      (sum, grade) => sum + (grade.score / grade.maxScore) * 100,
      0
    );
    return (total / filteredGrades.length).toFixed(1);
  };

  const getTopPerformers = () => {
    return [...filteredGrades]
      .sort((a, b) => (b.score / b.maxScore) - (a.score / a.maxScore))
      .slice(0, 3);
  };

  const subjects = [...new Set(grades.map(g => g.subject))];
  const classes = [...new Set(grades.map(g => g.class))];

  return (
    <div className="grades fade-in">
      <div className="page-header">
        <h1>Grades</h1>
        <p>Track student performance and assessments</p>
        <button className="btn btn-primary">
          <Plus size={18} /> Add Grade
        </button>
      </div>

      <div className="grades-overview">
        <div className="overview-card">
          <div className="overview-icon">
            <BarChart3 size={32} />
          </div>
          <div className="overview-content">
            <h3>{getClassAverage()}%</h3>
            <p>Class Average</p>
            <div className="trend">
              <TrendingUp size={14} />
              <span>+2.3% from last month</span>
            </div>
          </div>
        </div>

        <div className="top-performers">
          <h3>Top Performers</h3>
          {getTopPerformers().map((grade, index) => (
            <div key={grade.id} className="performer-item">
              <div className="rank">{index + 1}</div>
              <div className="performer-info">
                <span className="name">{grade.studentName}</span>
                <span className="score">
                  {grade.score}/{grade.maxScore}
                </span>
              </div>
              <Award size={16} className="award-icon" />
            </div>
          ))}
        </div>
      </div>

      <div className="grades-controls">
        <div className="filter-container">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search grades..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="form-control filter-select"
          >
            <option value="">All Subjects</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>

          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="form-control filter-select"
          >
            <option value="">All Classes</option>
            {classes.map((className) => (
              <option key={className} value={className}>
                {className}
              </option>
            ))}
          </select>
        </div>

        <div className="action-buttons">
          <button className="btn btn-secondary">
            <Filter size={16} /> Advanced Filter
          </button>
          <button className="btn btn-secondary">
            <Download size={16} /> Export Grades
          </button>
        </div>
      </div>

      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Subject</th>
                <th>Assessment</th>
                <th>Score</th>
                <th>Grade</th>
                <th>Date</th>
                <th>Teacher</th>
              </tr>
            </thead>
            <tbody>
              {filteredGrades.map((grade) => (
                <tr key={grade.id}>
                  <td>
                    <div className="student-info">
                      <div className="student-avatar">
                        {grade.studentName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="student-name">{grade.studentName}</div>
                        <div className="student-class">{grade.class}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="subject-badge">{grade.subject}</span>
                  </td>
                  <td>
                    <span className="assessment-name">{grade.assessment}</span>
                  </td>
                  <td>
                    <div className="score-container">
                      <span className="score">{grade.score}/{grade.maxScore}</span>
                      <div className="score-bar">
                        <div
                          className="score-fill"
                          style={{ width: `${(grade.score / grade.maxScore) * 100}%` }}
                        />
                      </div>
                      <span className="percentage">
                        {((grade.score / grade.maxScore) * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className={`grade-badge ${getGradeColor(grade.grade)}`}>
                      {grade.grade}
                    </span>
                  </td>
                  <td>
                    <span className="grade-date">
                      {new Date(grade.date).toLocaleDateString()}
                    </span>
                  </td>
                  <td>
                    <span className="teacher-name">{grade.teacher}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Grades;
