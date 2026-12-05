import { useRef, useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const handleAdd = (e) => {
    e.preventDefault(); // lets the Enter key work too, without a page reload

    const text = task.trim();

    // Validation
    if (!text) {
      setError("Please enter a task.");
      return;
    }
    if (tasks.some((t) => t.text.toLowerCase() === text.toLowerCase())) {
      setError("This task is already in the list.");
      return;
    }

    // Add the task, clear the field, clear any old error
    setTasks((prev) => [...prev, { id: Date.now(), text }]);
    setTask("");
    setError("");
    inputRef.current.focus();
  };

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Ascending (A -> Z) order, ignoring upper/lower case
  const sortedTasks = [...tasks].sort((a, b) =>
    a.text.localeCompare(b.text, undefined, { sensitivity: "base" })
  );

  return (
    <div>
      <h1>Todo List</h1>

      <form onSubmit={handleAdd}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => {
            setTask(e.target.value);
            setError("");
          }}
        />
        <button type="submit">Add</button>
      </form>

      {error && <p role="alert">{error}</p>}

      {sortedTasks.length === 0 ? (
        <p>No tasks yet. Add one above!</p>
      ) : (
        <ul>
          {sortedTasks.map((t) => (
            <li key={t.id}>
              {t.text} <button onClick={() => handleDelete(t.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;