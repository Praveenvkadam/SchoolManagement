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

const Parents = () => {
  const [parents, setParents] = useState([
    {
      id: 1,
      name: 'Robert Smith',
      email: 'robert.smith@email.com',
      phone: '+1 (555) 123-4568',
      address: '123 Main St, City, State 12345',
      children: 'John Smith',
      status: 'active'
    },
    {
      id: 2,
      name: 'Michael Johnson',
      email: 'michael.johnson@email.com',
      phone: '+1 (555) 234-5679',
      address: '456 Oak Ave, City, State 12345',
      children: 'Sarah Johnson',
      status: 'active'
    },
    {
      id: 3,
      name: 'Jennifer Davis',
      email: 'jennifer.davis@email.com',
      phone: '+1 (555) 345-6790',
      address: '789 Pine St, City, State 12345',
      children: 'Emily Davis',
      status: 'active'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedParent, setSelectedParent] = useState(null);

  const filteredParents = parents.filter(parent => 
    parent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    parent.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    parent.children.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddParent = () => {
    setModalMode('add');
    setSelectedParent(null);
    setIsModalOpen(true);
  };

  const handleEditParent = (parent) => {
    setModalMode('edit');
    setSelectedParent(parent);
    setIsModalOpen(true);
  };

  const handleViewParent = (parent) => {
    setModalMode('view');
    setSelectedParent(parent);
    setIsModalOpen(true);
  };

  const handleDeleteParent = (id) => {
    if (window.confirm('Are you sure you want to delete this parent?')) {
      setParents(parents.filter(parent => parent.id !== id));
    }
  };

  const handleSaveParent = (parentData) => {
    if (modalMode === 'add') {
      const newParent = {
        id: Math.max(...parents.map(p => p.id)) + 1,
        ...parentData
      };
      setParents([...parents, newParent]);
    } else if (modalMode === 'edit' && selectedParent) {
      setParents(parents.map(parent => 
        parent.id === selectedParent.id 
          ? { ...parent, ...parentData }
          : parent
      ));
    }
    setIsModalOpen(false);
  };

  return (
    <div className="parents fade-in">
      <div className="page-header">
        <h1>Parents</h1>
        <p>Manage parent or guardian information</p>
        <button className="btn btn-primary" onClick={handleAddParent}>
          <Plus size={18} />
          Add Parent
        </button>
      </div>

      <div className="parents-controls">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search parents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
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
                <th>Parent</th>
                <th>Contact</th>
                <th>Child</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredParents.map((parent) => (
                <tr key={parent.id}>
                  <td>
                    <div className="parent-info">
                      <div className="parent-name">{parent.name}</div>
                      <div className="parent-email">{parent.email}</div>
                    </div>
                  </td>

                  <td>
                    <div className="contact-info">
                      <Mail size={14} /> {parent.email}
                      <Phone size={14} /> {parent.phone}
                    </div>
                  </td>

                  <td>{parent.children}</td>

                  <td>
                    <span className={`status-badge status-${parent.status}`}>
                      {parent.status}
                    </span>
                  </td>

                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn view"
                        onClick={() => handleViewParent(parent)}
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        className="action-btn edit"
                        onClick={() => handleEditParent(parent)}
                        title="Edit Parent"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => handleDeleteParent(parent.id)}
                        title="Delete Parent"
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
        <ParentModal
          mode={modalMode}
          parent={selectedParent}
          onSave={handleSaveParent}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

const ParentModal = ({ mode, parent, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    name: parent?.name || '',
    email: parent?.email || '',
    phone: parent?.phone || '',
    address: parent?.address || '',
    children: parent?.children || '',
    status: parent?.status || 'active'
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
          {mode === 'add' && 'Add New Parent'}
          {mode === 'edit' && 'Edit Parent'}
          {mode === 'view' && 'Parent Details'}
        </h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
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
          <label>Email</label>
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
          <label>Phone</label>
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
          <label>Address</label>
          <textarea
            className="form-control"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            required
            readOnly={isReadOnly}
          />
        </div>

        <div className="form-group">
          <label>Children</label>
          <input
            type="text"
            className="form-control"
            value={formData.children}
            onChange={(e) => setFormData({ ...formData, children: e.target.value })}
            required
            readOnly={isReadOnly}
          />
        </div>

        {!isReadOnly && (
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {mode === 'add' ? 'Add Parent' : 'Save Changes'}
            </button>
          </div>
        )}
      </form>
    </Modal>
  );
};

export default Parents;
