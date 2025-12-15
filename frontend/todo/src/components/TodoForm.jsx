export default function ToDoForm({ title, setTitle, description, setDescription, createTask }) {
  return (
    <aside className="form-container">
      <h1>Create new task</h1>
      <form onSubmit={(e) => createTask(title, description, e)}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Create</button>
      </form>
    </aside>
  );
}
