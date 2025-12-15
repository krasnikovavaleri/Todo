import { useState, useEffect } from "react";
import axios from "axios";
import ToDoForm from "./components/TodoForm";
import ToDoList from "./components/TodoList";
import './App.css';

const API_URL = "http://localhost:5146/api/todo";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Завантаження всіх задач при старті
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
    } catch (err) {
      console.error("Помилка завантаження задач:", err);
    }
  };

  // Створення нової задачі
  const createTask = async (title, description, e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5146/api/todo", { title, description }, {
      headers: { "Content-Type": "application/json" },
    })
      setTasks((prev) => [...prev, res.data]);
      setTitle("");
      setDescription("");
    } catch (err) {
      console.error("Помилка створення задачі:", err);
    }
  };

  // Пошук задач за title через POST
const handleSearch = async (e) => {
  e.preventDefault();
  try {
    if (!searchTerm.trim()) {
      fetchTasks(); // якщо пустий пошук, завантажуємо всі задачі
      return;
    }

    const res = await axios.get(`${API_URL}/search`, {
      params: { title: searchTerm },
    });

    setTasks(res.data);
  } catch (err) {
    console.error("Помилка пошуку:", err);
  }
};


  return (
<div className="container">
  <ToDoForm
    title={title}
    setTitle={setTitle}
    description={description}
    setDescription={setDescription}
    createTask={createTask}
  />

  <div className="right-panel">
    <form className="search-bar" onSubmit={handleSearch}>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search tasks..."
      />
      <button type="submit">Search</button>
    </form>

    <ToDoList tasks={tasks} setTasks={setTasks} />
  </div>
</div>

  );
}
