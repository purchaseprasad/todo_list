import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { getTodos, createTodo, updateTodo, deleteTodo } from "./api";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  const itemsLeft = todos.filter((t) => !t.completed).length;
  const visibleTodos = todos.filter(
    (t) => filter === "All" || t.completed === (filter === "Completed")
  );

  useEffect(() => {
    loadTodos();
  }, []);

  async function loadTodos() {
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError("Could not load todos. Is the server running?");
    }
  }

  async function handleAdd(description) {
    try {
      const todo = await createTodo(description);
      setTodos((prev) => [...prev, todo]);
    } catch (err) {
      setError("Could not add todo.");
    }
  }

  async function handleToggle(todo) {
    try {
      const updated = await updateTodo(todo.id, { completed: !todo.completed });
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? updated : t)));
    } catch (err) {
      setError("Could not update todo.");
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError("Could not delete todo.");
    }
  }

  return (
    <div className="app">
      <h1>PERN Todo List</h1>
      <TodoForm onAdd={handleAdd} />
      {error && <p className="error">{error}</p>}
      <div className="filters">
        <span>
          {itemsLeft} {itemsLeft === 1 ? "item" : "items"} left
        </span>
        <div>
          {["All", "Active", "Completed"].map((name) => (
            <button
              key={name}
              className={filter === name ? "selected" : ""}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <TodoList
        todos={visibleTodos}
        emptyMessage={
          todos.length === 0
            ? "No todos yet. Add one above!"
            : `No ${filter.toLowerCase()} todos.`
        }
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
