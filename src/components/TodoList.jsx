import { useState } from "react";
import "../styles/style.css";

let nextId = 0;

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [name, setName] = useState("");

  const handleClick = () => {
    if (!name) {
      alert("Please Enter The Todo !");
    } else {
      setTodos([...todos, { id: nextId++, name: name }]);
    }
    setName("");
  };

  const removeTodo = (id) => {
    const deleteTodo = todos.filter((todo) => todo.id !== id);
    setTodos(deleteTodo);
  };

  return (
    <div className="container">
      <div className="todo-container">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="enter the todo"
        />
        <button onClick={() => handleClick()}>add Todo</button>
      </div>
      <ul className="todos-list">
        {todos.map((todo) => {
          return (
            <li key={todo.id} className="todo">
              <span>{todo.name}</span>
              <button className="delete" onClick={() => removeTodo(todo.id)}>
                x
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
export default TodoList;
