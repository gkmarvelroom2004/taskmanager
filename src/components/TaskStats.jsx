
function TaskStats({ tasks }) {
  const total = tasks.length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const statistics = [
    { title: "Total Tasks", value: total, color: "blue" },
    { title: "Pending", value: pending, color: "orange" },
    { title: "In Progress", value: inProgress, color: "purple" },
    { title: "Completed", value: completed, color: "green" }
  ];

  return (
    <div className="stats-container">
      {statistics.map((stat) => (
        <div className={`stat-card ${stat.color}`} key={stat.title}>
          <p>{stat.title}</p>
          <h2>{stat.value}</h2>
        </div>
      ))}
    </div>
  );
}

export default TaskStats;
