import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  Users,
  Clock,
  Calendar 
} from 'lucide-react';
import Modal from './Modal';

const Classes = () => {
  const [classes, setClasses] = useState([
    {
      id: 1,
      name: 'Advanced Mathematics',
      subject: 'Mathematics',
      teacher: 'Dr. Alice Williams',
      grade: '10',
      room: 'Room 101',
      schedule: 'Mon, Wed, Fri - 09 AM',
      duration: '60 min',
      studentCount: 25,
      maxCapacity: 30,
      status: 'active'
    },
    {
      id: 2,
      name: 'Physics Laboratory',
      subject: 'Physics',
      teacher: 'Mr. David Brown',
      grade: '11',
      room: 'Lab 204',
      schedule: 'Tue, Thu - 02 PM',
      duration: '90 min',
      studentCount: 20,
      maxCapacity: 25,
      status: 'active'
    },
    {
      id: 3,
      name: 'English Literature',
      subject: 'English',
      teacher: 'Ms. Emma Thompson',
      grade: '9',
      room: 'Room 203',
      schedule: 'Daily - 11 AM',
      duration: '45 min',
      studentCount: 30,
      maxCapacity: 30,
      status: 'active'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedClass, setSelectedClass] = useState(null);

  const filteredClasses = classes.filter(classItem => {
    const matchesSearch =
      classItem.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      classItem.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      classItem.teacher.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesGrade = selectedGrade === '' || classItem.grade === selectedGrade;

    return matchesSearch && matchesGrade;
  });

  const handleAddClass = () => {
    setModalMode('add');
    setSelectedClass(null);
    setIsModalOpen(true);
  };

  const handleEditClass = (classItem) => {
    setModalMode('edit');
    setSelectedClass(classItem);
    setIsModalOpen(true);
  };

  const handleViewClass = (classItem) => {
    setModalMode('view');
    setSelectedClass(classItem);
    setIsModalOpen(true);
  };

  const handleDeleteClass = (id) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      setClasses(classes.filter(classItem => classItem.id !== id));
    }
  };

  const handleSaveClass = (classData) => {
    if (modalMode === 'add') {
      const newClass = {
        id: Math.max(...classes.map(c => c.id)) + 1,
        ...classData
      };
      setClasses([...classes, newClass]);
    } else if (modalMode === 'edit' && selectedClass) {
      setClasses(classes.map(classItem =>
        classItem.id === selectedClass.id
          ? { ...classItem, ...classData }
          : classItem
      ));
    }
    setIsModalOpen(false);
  };

  return (
    <div className="classes fade-in">
      <div className="page-header">
        <h1>Classes</h1>
        <p>Manage class schedules and assignments</p>
        <button className="btn btn-primary" onClick={handleAddClass}>
          <Plus size={18} /> Add Class
        </button>
      </div>

      <div className="classes-controls">
        <div className="search-filter-container">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search classes..."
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
            <Filter size={16} /> Filter
          </button>
          <button className="btn btn-secondary">
            <Calendar size={16} /> Schedule View
          </button>
        </div>
      </div>

      <div className="classes-grid">
        {filteredClasses.map((classItem) => (
          <div key={classItem.id} className="class-card">
            <div className="class-card-header">
              <div className="class-info">
                <h3 className="class-name">{classItem.name}</h3>
                <p className="class-subject">{classItem.subject} • Grade {classItem.grade}</p>
              </div>
              <span className={`status-badge status-${classItem.status}`}>
                {classItem.status}
              </span>
            </div>

            <div className="class-details">
              <div className="detail-item">
                <Users size={16} />
                <span>{classItem.teacher}</span>
              </div>
              <div className="detail-item">
                <Clock size={16} />
                <span>{classItem.schedule} ({classItem.duration})</span>
              </div>
              <div className="detail-item">
                <Calendar size={16} />
                <span>{classItem.room}</span>
              </div>
            </div>

            <div className="class-capacity">
              <div className="capacity-info">
                <span>{classItem.studentCount}/{classItem.maxCapacity}</span>
                <div className="capacity-bar">
                  <div 
                    className="capacity-fill"
                    style={{ width: `${(classItem.studentCount / classItem.maxCapacity) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="class-actions">
              <button
                className="action-btn view"
                onClick={() => handleViewClass(classItem)}
                title="View Details"
              >
                <Eye size={16} /> View
              </button>
              <button
                className="action-btn edit"
                onClick={() => handleEditClass(classItem)}
                title="Edit Class"
              >
                <Edit size={16} /> Edit
              </button>
              <button
                className="action-btn delete"
                onClick={() => handleDeleteClass(classItem.id)}
                title="Delete Class"
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <ClassModal
          mode={modalMode}
          classData={selectedClass}
          onSave={handleSaveClass}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

const ClassModal = ({ mode, classData, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    name: classData?.name || '',
    subject: classData?.subject || '',
    teacher: classData?.teacher || '',
    grade: classData?.grade || '',
    room: classData?.room || '',
    schedule: classData?.schedule || '',
    duration: classData?.duration || '',
    studentCount: classData?.studentCount || 0,
    maxCapacity: classData?.maxCapacity || 30,
    status: classData?.status || 'active'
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
          {mode === 'add' && 'Add New Class'}
          {mode === 'edit' && 'Edit Class'}
          {mode === 'view' && 'Class Details'}
        </h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Class Name</label>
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
            <label className="form-label">Subject</label>
            <input
              type="text"
              className="form-control"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              required
              readOnly={isReadOnly}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Teacher</label>
            <input
              type="text"
              className="form-control"
              value={formData.teacher}
              onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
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
            <label className="form-label">Room</label>
            <input
              type="text"
              className="form-control"
              value={formData.room}
              onChange={(e) => setFormData({ ...formData, room: e.target.value })}
              required
              readOnly={isReadOnly}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Schedule</label>
            <input
              type="text"
              className="form-control"
              value={formData.schedule}
              onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
              placeholder="e.g., Mon, Wed, Fri - 09 AM"
              required
              readOnly={isReadOnly}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Duration</label>
            <input
              type="text"
              className="form-control"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              placeholder="e.g., 60 min"
              required
              readOnly={isReadOnly}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Max Capacity</label>
            <input
              type="number"
              className="form-control"
              value={formData.maxCapacity}
              onChange={(e) => setFormData({ ...formData, maxCapacity: e.target.value })}
              min="1"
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
              {mode === 'add' ? 'Add Class' : 'Save Changes'}
            </button>
          </div>
        )}
      </form>
    </Modal>
  );
};

export default Classes;
