import { FaCheckCircle, FaRegCircle } from "react-icons/fa";

export default function TodoItem({ task, deleteTask, handleComplete }) {
  return (
    <div className="task-item">
      <div className="task-checkbox" onClick={() => handleComplete(task.id)}>
        {task.isCompleted ? (
          <FaCheckCircle size={24} color="#27ae60" />
        ) : (
          <FaRegCircle size={24} color="#e74c3c" />
        )}
      </div>
      <div className="task-info">
        <h2>{task.title}</h2>
        <p>{task.description}</p>
        <p>{task.date}</p>
      </div>
      <button className="delete" onClick={() => deleteTask(task.id)}>🗑️</button>
    </div>
  );
}
