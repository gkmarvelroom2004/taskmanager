
function Sidebar({ active, setActive }) {
  const menuItems = [
    "Dashboard",
    "All Tasks",
    "Pending",
    "In Progress",
    "Completed"
  ];

  return (
    <aside className="sidebar">

      <h3>WORKSPACE</h3>

      <nav>
        {menuItems.map((item) => (
          <button
            key={item}
            className={active === item ? "active" : ""}
            onClick={() => setActive(item)}
          >
            {item}
          </button>
        ))}
      </nav>

      <div className="sidebar-divider"></div>

      <h3>TASK MANAGEMENT</h3>

      <button
        className={`create-task-btn ${
          active === "Create New Task" ? "active" : ""
        }`}
        onClick={() => setActive("Create New Task")}
      >
        + Create New Task
      </button>

    </aside>
  );
}

export default Sidebar;
