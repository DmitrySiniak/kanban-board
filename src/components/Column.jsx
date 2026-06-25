import TaskCard from "./TaskCard";

function Column({
  title,
  status,
  tasks,
  deleteTask,
  moveLeft,
  moveRight
}) {
  const filteredTasks = tasks.filter(
    task => task.status === status
  );

  return (
    <div className="column">
      <h2>{title}</h2>

      {filteredTasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          moveLeft={moveLeft}
          moveRight={moveRight}
        />
      ))}
    </div>
  );
}

export default Column;