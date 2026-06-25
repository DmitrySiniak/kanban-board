function TaskCard({
  task,
  deleteTask,
  moveLeft,
  moveRight
}) {
  return (
    <div className="task-card">
      <p>{task.title}</p>

      <div className="buttons">
        <button
          onClick={() =>
            moveLeft(task.id)
          }
        >
          ←
        </button>

        <button
          onClick={() =>
            moveRight(task.id)
          }
        >
          →
        </button>

        <button
          onClick={() =>
            deleteTask(task.id)
          }
        >
          Удалить
        </button>
      </div>
    </div>
  );
}

export default TaskCard;