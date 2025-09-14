import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  Download,
  Mail,
  Phone 
} from 'lucide-react';
import Modal from './Modal';
import './Students.css';

const Students = () => {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@email.com',
      phone: '+1 (555) 123-4567',
      grade: '10',
      class: '10A',
      dateOfBirth: '2008-03-15',
      address: '123 Main St, City, State 12345',
      parentName: 'Robert Smith',
      parentPhone: '+1 (555) 123-4568',
      status: 'active'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      phone: '+1 (555) 234-5678',
      grade: '9',
      class: '9B',
      dateOfBirth: '2009-07-22',
      address: '456 Oak Ave, City, State 12345',
      parentName: 'Michael Johnson',
      parentPhone: '+1 (555) 234-5679',
      status: 'active'
    },
    {
      id: 3,
      name: 'Emily Davis',
      email: 'emily.davis@email.com',
      phone: '+1 (555) 345-6789',
      grade: '11',
      class: '11A',
      dateOfBirth: '2007-11-08',
      address: '789 Pine St, City, State 12345',
      parentName: 'Jennifer Davis',
      parentPhone: '+1 (555) 345-6790',
      status: 'active'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.class.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = selectedGrade === '' || student.grade === selectedGrade;
    return matchesSearch && matchesGrade;
  });

  const handleAddStudent = () => {
    setModalMode('add');
    setSelectedStudent(null);
    setIsModalOpen(true);
  };

  const handleEditStudent = (student) => {
    setModalMode('edit');
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleViewStudent = (student) => {
    setModalMode('view');
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleDeleteStudent = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter(student => student.id !== id));
    }
  };

  const handleSaveStudent = (studentData) => {
    if (modalMode === 'add') {
      const newStudent = {
        id: Math.max(...students.map(s => s.id)) + 1,
        ...studentData
      };
      setStudents([...students, newStudent]);
    } else if (modalMode === 'edit' && selectedStudent) {
      setStudents(students.map(student => 
        student.id === selectedStudent.id 
          ? { ...student, ...studentData }
          : student
      ));
    }
    setIsModalOpen(false);
  };

  return (
    <div className="students fade-in">
      <div className="page-header">
        <h1>Students</h1>
        <p>Manage student information and enrollment</p>
        <button className="btn btn-primary" onClick={handleAddStudent}>
          <Plus size={18} />
          Add Student
        </button>
      </div>

      <div className="students-controls">
        <div className="search-filter-container">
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
          
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="form-control grade-filter"
          >
            <option value="">All Grades</option>
            <option value="9">Grade 9</option>
            <option value="10">Grade 10</option>
            <option value="11">Grade 11</option>
            <option value="12">Grade 12</option>
          </select>
        </div>

        <div className="action-buttons">
          <button className="btn btn-secondary">
            <Filter size={16} />
            Filter
          </button>
          <button className="btn btn-secondary">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Grade & Class</th>
                <th>Contact</th>
                <th>Parent</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>
                    <div className="student-info">
                      <div className="student-avatar">
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="student-name">{student.name}</div>
                      <div className="student-email">{student.email}</div>
                    </div>
                  </td>
                  <td>
                    <div className="grade-class">
                      <span className="grade">Grade {student.grade}</span>
                      <span className="class">{student.class}</span>
                    </div>
                  </td>
                  <td>
                    <div className="contact-info">
                      <div className="contact-item">
                        <Mail size={14} />
                        {student.email}
                      </div>
                      <div className="contact-item">
                        <Phone size={14} />
                        {student.phone}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="parent-info">
                      <div className="parent-name">{student.parentName}</div>
                      <div className="parent-phone">{student.parentPhone}</div>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge status-${student.status}`}>
                      {student.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn view"
                        onClick={() => handleViewStudent(student)}
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        className="action-btn edit"
                        onClick={() => handleEditStudent(student)}
                        title="Edit Student"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => handleDeleteStudent(student.id)}
                        title="Delete Student"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <StudentModal
          mode={modalMode}
          student={selectedStudent}
          onSave={handleSaveStudent}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

const StudentModal = ({ mode, student, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    name: student?.name || '',
    email: student?.email || '',
    phone: student?.phone || '',
    grade: student?.grade || '',
    class: student?.class || '',
    dateOfBirth: student?.dateOfBirth || '',
    address: student?.address || '',
    parentName: student?.parentName || '',
    parentPhone: student?.parentPhone || '',
    status: student?.status || 'active'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const isReadOnly = mode === 'view';

  return (
    <Modal onClose={onClose}>
      <div className="modal-header">
        <h2>
          {mode === 'add' && 'Add New Student'}
          {mode === 'edit' && 'Edit Student'}
          {mode === 'view' && 'Student Details'}
        </h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              readOnly={isReadOnly}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              readOnly={isReadOnly}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone</label>
            <input
              type="tel"
              className="form-control"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              readOnly={isReadOnly}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Date of Birth</label>
            <input
              type="date"
              className="form-control"
              value={formData.dateOfBirth}
              onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
              required
              readOnly={isReadOnly}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Grade</label>
            <select
              className="form-control form-select"
              value={formData.grade}
              onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              required
              disabled={isReadOnly}
            >
              <option value="">Select Grade</option>
              <option value="9">Grade 9</option>
              <option value="10">Grade 10</option>
              <option value="11">Grade 11</option>
              <option value="12">Grade 12</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Class</label>
            <input
              type="text"
              className="form-control"
              value={formData.class}
              onChange={(e) => setFormData({ ...formData, class: e.target.value })}
              placeholder="e.g., 10A, 9B"
              required
              readOnly={isReadOnly}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Address</label>
          <textarea
            className="form-control"
            rows={3}
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            required
            readOnly={isReadOnly}
          />
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Parent/Guardian Name</label>
            <input
              type="text"
              className="form-control"
              value={formData.parentName}
              onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
              required
              readOnly={isReadOnly}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Parent Phone</label>
            <input
              type="tel"
              className="form-control"
              value={formData.parentPhone}
              onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
              required
              readOnly={isReadOnly}
            />
          </div>
        </div>

        {!isReadOnly && (
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {mode === 'add' ? 'Add Student' : 'Save Changes'}
            </button>
          </div>
        )}
      </form>
    </Modal>
  );
};

export default Students;
