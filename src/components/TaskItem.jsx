
function TaskItem({ task, onEdit, onDelete, onStatusChange }) {
  return (
    <div className="task-item">
      <div className="task-details">
        <h3>{task.title}</h3>
        <p>{task.description || "No description provided."}</p>

        <div className="task-meta">
          <span className={`priority ${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>

          <span className={`status ${task.status.toLowerCase().replace(" ", "-")}`}>
            {task.status}
          </span>
        </div>

        <small>Task ID: {task.id}</small>
        <small>
          Start: {task.startDate || "Not set"} |
          Due: {task.dueDate || "Not set"}
        </small>
      </div>

      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <button onClick={() => onEdit(task)} className="edit-btn">
          Edit
        </button>

        <button onClick={() => onDelete(task.id)} className="delete-btn">
          Delete
        </button>
      </div>
    </div>
  );
}
export default TaskItem;
