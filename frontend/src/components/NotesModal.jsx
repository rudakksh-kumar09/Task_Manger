import './NotesModal.css';

const NotesModal = ({ task, onClose }) => {
  if (!task) return null;

  return (
    <div className="notes-modal-overlay" onClick={onClose}>
      <div className="notes-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="notes-modal-header">
          <div>
            <h3>Update History</h3>
            <p className="task-title">{task.title}</p>
          </div>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="notes-modal-body">
          {task.notes && task.notes.length > 0 ? (
            <div className="notes-timeline">
              {task.notes.map((note, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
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
                </div>
              ))}
            </div>
          ) : (
            <div className="no-notes">
              <p>No updates yet. Users will add notes when they update the task status.</p>
            </div>
          )}
        </div>

        <div className="notes-modal-footer">
          <button onClick={onClose} className="btn-primary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotesModal;
