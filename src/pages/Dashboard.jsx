import { useState } from "react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import TaskStats from "../components/TaskStats";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [active, setActive] = useState("Dashboard");

  
  const addTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
    };

    setTasks((prev) => [...prev, newTask]);

    setActive("All Tasks");
  };

  // Update task
  const updateTask = (updatedTask) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updatedTask.id ? updatedTask : task)),
    );

    setEditingTask(null);
    setActive("All Tasks");
  };

  // Delete task
  const deleteTask = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks((prev) => prev.filter((task) => task.id !== id));
    }
  };

  // Change status
  const changeStatus = (id, newStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task,
      ),
    );
  };

  // Filter tasks
  const visibleTasks = tasks.filter((task) => {
    if (active === "Pending") {
      return task.status === "Pending";
    }

    if (active === "In Progress") {
      return task.status === "In Progress";
    }

    if (active === "Completed") {
      return task.status === "Completed";
    }

    return true;
  });

  // Open edit form
  const handleEdit = (task) => {
    setEditingTask(task);
    setActive("Create New Task");
  };

  return (
    <div className="app-container">
      <Header />

      <div className="dashboard-layout">
        <Sidebar
          active={active}
          setActive={(page) => {
            setEditingTask(null);
            setActive(page);
          }}
        />

        <main className="main-content">
          <div className="welcome-section">
            <h1>{editingTask ? "Update Task" : active}</h1>

            <p>
              {active === "Create New Task"
                ? "Create and manage your activities."
                : "Manage your activities and track your progress."}
            </p>
          </div>

          {active === "Dashboard" && (
            <>
              <TaskStats tasks={tasks} />

              <TaskList
                tasks={tasks}
                onEdit={handleEdit}
                onDelete={deleteTask}
                onStatusChange={changeStatus}
              />
            </>
          )}

          {active === "Create New Task" && (
            <TaskForm
              key={editingTask ? editingTask.id : "new-task"}
              onAddTask={addTask}
              editingTask={editingTask}
              onUpdateTask={updateTask}
              onCancelEdit={() => {
                setEditingTask(null);
                setActive("All Tasks");
              }}
            />
          )}

          {active !== "Dashboard" && active !== "Create New Task" && (
            <TaskList
              tasks={visibleTasks}
              onEdit={handleEdit}
              onDelete={deleteTask}
              onStatusChange={changeStatus}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
