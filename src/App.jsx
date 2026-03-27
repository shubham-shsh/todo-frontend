import { useState, useEffect } from "react";
import "./App.css";
import { TodoProvider } from "./contexts";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

// const BASE_URL = "http://localhost:5000"; // change after deploy
const BASE_URL = "https://todo-backend-hqm6.onrender.com";

function App() {
  const [todos, setTodos] = useState([]);

  // 🔹 Fetch todos from backend
  useEffect(() => {
    fetch(`${BASE_URL}/todos`)
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch((err) => console.log(err));
  }, []);

  // 🔹 Add todo
  const addTodo = async (todo) => {
    const res = await fetch(`${BASE_URL}/todos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(todo),
    });

    const newTodo = await res.json();
    setTodos((prev) => [newTodo, ...prev]);
  };

  // 🔹 Update todo
  const updateTodo = async (id, todo) => {
    const res = await fetch(`${BASE_URL}/todos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(todo),
    });

    const updated = await res.json();

    setTodos((prev) =>
      prev.map((t) => (t._id === id ? updated : t))
    );
  };

  // 🔹 Delete todo
  const deleteTodo = async (id) => {
    await fetch(`${BASE_URL}/todos/${id}`, {
      method: "DELETE",
    });

    setTodos((prev) => prev.filter((t) => t._id !== id));
  };

  // 🔹 Toggle complete
  const toggleComplete = async (id) => {
    const todo = todos.find((t) => t._id === id);

    const res = await fetch(`${BASE_URL}/todos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...todo, completed: !todo.completed }),
    });

    const updated = await res.json();

    setTodos((prev) =>
      prev.map((t) => (t._id === id ? updated : t))
    );
  };

  return (
    <TodoProvider
      value={{ todos, addTodo, deleteTodo, updateTodo, toggleComplete }}
    >
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">
            Manage Your Todos
          </h1>

          <div className="mb-4">
            <TodoForm />
          </div>

          <div className="flex flex-wrap gap-y-3">
            {todos.map((todo) => (
              <div key={todo._id} className="w-full">
                <TodoItem todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;