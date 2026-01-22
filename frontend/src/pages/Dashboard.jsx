import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { tasksAPI } from '../services/api';
import TaskModal from '../components/TaskModal';
import NotesModal from '../components/NotesModal';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [viewingTask, setViewingTask] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, [filterStatus]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await tasksAPI.getAll(filterStatus);
      setTasks(response.data.tasks);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    try {
      await tasksAPI.delete(taskId);
      fetchTasks();
    } catch (err) {
      alert(err.message || 'Failed to delete task');
    }
  };

  const handleModalClose = (shouldRefresh) => {
    setShowModal(false);
    setEditingTask(null);
    if (shouldRefresh) {
      fetchTasks();
    }
  };

  const handleViewNotes = (task) => {
    setViewingTask(task);
    setShowNotesModal(true);
  };

  const handleNotesModalClose = () => {
    setShowNotesModal(false);
    setViewingTask(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'status-completed';
      case 'in-progress':
        return 'status-progress';
      default:
        return 'status-pending';
    }
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-content">
          <h1>Task Manager</h1>
          <div className="navbar-right">
            <span className="user-info">
              {user?.name} ({user?.role})
            </span>
            <button onClick={handleLogout} className="btn-logout">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h2>My Tasks</h2>
          <div className="dashboard-actions">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="filter-select"
            >
              <option value="">All Tasks</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            {user?.role === 'admin' && (
              <button onClick={handleCreateTask} className="btn-primary">
                + Create Task
              </button>
            )}
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks found. Create your first task!</p>
          </div>
        ) : (
          <div className="tasks-grid">
            {tasks.map((task) => (
              <div 
                key={task._id} 
                className="task-card"
                onClick={() => handleEditTask(task)}
                style={{ cursor: 'pointer' }}
              >
                <div className="task-header">
                  <h3>{task.title}</h3>
                  <span className={`status-badge ${getStatusColor(task.status)}`}>
                    {task.status}
                  </span>
                </div>
                <p className="task-description">{task.description}</p>
                <div className="task-footer">
                  <span className="task-date">
                    {new Date(task.createdAt).toLocaleDateString()}
                  </span>
                  <div className="task-actions">
                    {user?.role === 'admin' && task.notes && task.notes.length > 0 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleViewNotes(task);
                        }}
                        className="btn-view-notes"
                        title="View user updates"
                      >
                        Updates ({task.notes.length})
                      </button>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditTask(task);
                      }}
                      className="btn-edit"
                    >
                      {user?.role === 'admin' ? 'Edit' : 'Give Updates'}
                    </button>
                    {user?.role === 'admin' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteTask(task._id);
                        }}
                        className="btn-delete"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <TaskModal
          task={editingTask}
          onClose={handleModalClose}
        />
      )}

      {showNotesModal && (
        <NotesModal
          task={viewingTask}
          onClose={handleNotesModalClose}
        />
      )}
    </div>
  );
};

export default Dashboard;
