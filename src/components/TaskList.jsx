export default function TaskList({ tasks, onEdit, onStatusChange, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="alert alert-info">
        No tasks yet. Create your first task above!
      </div>
    );
  }

  return (
    <div className="list-group">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="list-group-item d-flex justify-content-between align-items-start"
        >
          <div className="me-3">
            <h5 className="mb-1">{task.title}</h5>
            <p className="mb-1">{task.description}</p>
            <small className="text-muted">
              Created: {new Date(task.createdAt).toLocaleDateString()}{" "}
              {new Date(task.createdAt).toLocaleTimeString()}
            </small>
          </div>

          <div className="d-flex flex-column align-items-end">
            <div className="mb-2">
              <label className="me-2">Status:</label>
              <select
                value={task.status}
                onChange={(e) => onStatusChange(task.id, e.target.value)}
                className="form-select form-select-sm"
                style={{ width: "140px" }}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className="d-flex gap-2">
              <button
                className="btn btn-sm btn-outline-primary"
                onClick={() => onEdit(task)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => onDelete(task.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
