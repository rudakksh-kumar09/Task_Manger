import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { tasksAPI } from '../services/api';
import './TaskModal.css';

const TaskModal = ({ task, onClose }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
    note: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description,
        status: task.status,
        note: '',
      });
    }
  }, [task]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (task) {
        // Users can update status and add notes, admins can update everything
        const updateData = user?.role === 'admin' 
          ? formData 
          : { status: formData.status, note: formData.note };
        await tasksAPI.update(task._id, updateData);
      } else {
        await tasksAPI.create(formData);
      }
      onClose(true); // Close and refresh
    } catch (err) {
      setError(err.message || 'Failed to save task');
      setLoading(false);
    }
  };

  const isAdmin = user?.role === 'admin';
  const isEditing = !!task;
  const isUserEditing = isEditing && !isAdmin;

  return (
    <div className="modal-overlay" onClick={() => onClose(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{isUserEditing ? 'Update Task Status' : task ? 'Edit Task' : 'Create New Task'}</h3>
          <button className="modal-close" onClick={() => onClose(false)}>
            ×
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          {!isUserEditing && (
            <>
              <div className="form-group">
                <label htmlFor="title">Task Title</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="Enter task title"
                  minLength={3}
                  maxLength={100}
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  placeholder="Enter task description"
                  rows={4}
                  minLength={10}
                  maxLength={500}
                />
              </div>
            </>
          )}

          {isUserEditing && (
            <>
              <div className="task-info">
                <h4>{formData.title}</h4>
                <p>{formData.description}</p>
              </div>

              <div className="form-group">
                <label htmlFor="note">Add Update Note (Optional)</label>
                <textarea
                  id="note"
                  name="note"
                  value={formData.note || ''}
                  onChange={handleChange}
                  placeholder="Add a note about this status update..."
                  rows={3}
                  maxLength={500}
                />
              </div>
            </>
          )}

          {isUserEditing && (
            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          )}

          {isAdmin && task && task.notes && task.notes.length > 0 && (
            <div className="notes-section">
              <h4>Update History</h4>
              <div className="notes-list">
                {task.notes.map((note, index) => (
                  <div key={index} className="note-item">
                    <div className="note-header">
                      <span className="note-author">
                        {note.addedBy?.name || 'User'}
                      </span>
                      <span className="note-date">
                        {new Date(note.addedAt).toLocaleString()}
                      </span>
                    </div>
                    <p className="note-text">{note.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="modal-actions">
            <button
              type="button"
              onClick={() => onClose(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving...' : isUserEditing ? 'Update Status' : task ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
