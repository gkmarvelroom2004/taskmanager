import { useState } from "react";

function TaskForm({ onAddTask, editingTask, onUpdateTask, onCancelEdit }) {
  const initialForm = {
    title: "",
    description: "",
    priority: "Medium",
    startDate: "",
    dueDate: "",
    status: "Pending",
  };

  // Initialize form using existing task when editing
  const [formData, setFormData] = useState(() =>
    editingTask
      ? {
          title: editingTask.title || "",
          description: editingTask.description || "",
          priority: editingTask.priority || "Medium",
          startDate: editingTask.startDate || "",
          dueDate: editingTask.dueDate || "",
          status: editingTask.status || "Pending",
        }
      : initialForm,
  );

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Please enter a task title.");
      return;
    }

    if (
      formData.startDate &&
      formData.dueDate &&
      formData.dueDate < formData.startDate
    ) {
      alert("Due date cannot be earlier than start date.");
      return;
    }

    if (editingTask) {
      onUpdateTask({
        ...editingTask,
        ...formData,
      });
    } else {
      onAddTask(formData);
    }

    setFormData(initialForm);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{editingTask ? "Update Task" : "Create New Task"}</h2>

      <div className="form-group">
        <label>Task Title</label>
        <input
          type="text"
          name="title"
          placeholder="Enter task title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          name="description"
          placeholder="Describe your task"
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Priority</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Start Date</label>
          <input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="primary-btn">
          {editingTask ? "Save Changes" : "Add Task"}
        </button>

        {editingTask && (
          <button
            type="button"
            className="secondary-btn"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
export default TaskForm;
