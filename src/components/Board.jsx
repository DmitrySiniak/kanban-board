import Column from "./Column";

function Board({
  tasks,
  deleteTask,
  moveLeft,
  moveRight
}) {
  return (
    <div className="board">
      <Column
        title="To Do"
        status="todo"
        tasks={tasks}
        deleteTask={deleteTask}
        moveLeft={moveLeft}
        moveRight={moveRight}
      />

      <Column
        title="In Progress"
        status="progress"
        tasks={tasks}
        deleteTask={deleteTask}
        moveLeft={moveLeft}
        moveRight={moveRight}
      />

      <Column
        title="Done"
        status="done"
        tasks={tasks}
        deleteTask={deleteTask}
        moveLeft={moveLeft}
        moveRight={moveRight}
      />
    </div>
  );
}

export default Board;