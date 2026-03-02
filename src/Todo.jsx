import { useState } from "react";
import "./style.css";

const Todo = () => {
  const [todo, setTodo] = useState([]);
  const [input, setInput] = useState("");

  const handlerAddTodo = () => {
    if (!input.trim()) return;
    setTodo([...todo, { text: input, completed: false, id: Math.floor(Math.random() * 1000) }]);
    setInput("");
  };

  return (
    <div className="container">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="add todos"
      />
      <button onClick={handlerAddTodo}>Add</button>

      <ul className="todos-list">
        {todo.map((item) => (
          <li key={item.id} className="todo">
            <span
              onClick={() =>
                setTodo(todo.map(t =>
                  t.id === item.id ? { ...t, completed: !t.completed } : t
                ))
              }
              style={{
                textDecoration: item.completed ? "line-through" : "none",
                cursor: "pointer"
              }}
            >
              {item.text}
            </span>
            <button
              onClick={() => setTodo(todo.filter((t) => t.id !== item.id))}
              className="close"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;