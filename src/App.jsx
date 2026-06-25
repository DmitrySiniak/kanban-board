import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import Board from "./components/Board";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("kanban-tasks")) || []
  );

  useEffect(() => {
    localStorage.setItem(
      "kanban-tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  function addTask(title) {
    const newTask = {
      id: Date.now(),
      title,
      status: "todo"
    };

    setTasks(prev => [...prev, newTask]);
  }

  function deleteTask(id) {
    setTasks(prev =>
      prev.filter(task => task.id !== id)
    );
  }

  function moveRight(id) {
    setTasks(prev =>
      prev.map(task => {
        if (task.id !== id) return task;

        if (task.status === "todo") {
          return { ...task, status: "progress" };
        }

        if (task.status === "progress") {
          return { ...task, status: "done" };
        }

        return task;
      })
    );
  }

  function moveLeft(id) {
    setTasks(prev =>
      prev.map(task => {
        if (task.id !== id) return task;

        if (task.status === "done") {
          return { ...task, status: "progress" };
        }

        if (task.status === "progress") {
          return { ...task, status: "todo" };
        }

        return task;
      })
    );
  }

  return (
    <div className="container">
      <h1>Kanban Board</h1>

      <TaskForm addTask={addTask} />

      <Board
        tasks={tasks}
        deleteTask={deleteTask}
        moveLeft={moveLeft}
        moveRight={moveRight}
      />
    </div>
  );
}

export default App;