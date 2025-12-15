import axios from "axios";
import ToDoItem from "./TodoItem";

const API_URL = "http://localhost:5146/api/todo";

export default function ToDoList({ tasks, setTasks }) {

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Помилка видалення:", err);
    }
  };

  const handleComplete = async (id) => {
    const task = tasks.find((t) => t.id === id);
    const updated = { ...task, isCompleted: !task.isCompleted };

    try {
      await axios.patch(`${API_URL}/${id}/complete`, updated.isCompleted, {
        headers: { "Content-Type": "application/json" },
      });
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? updated : t))
      );
    } catch (err) {
      console.error("Помилка оновлення:", err);
    }
  };

  return (
    <div className="task-list">
      {tasks.map((task, index) => (
        <ToDoItem
          key={index}
          task={task}
          deleteTask={deleteTask}
          handleComplete={handleComplete}
        />
      ))}
    </div>
  );
}
