import { useState } from "react";
import "./todo.css";
import { useDispatch, useSelector } from "react-redux";
import {
  addTodo,
  removeTodo,
  updateTodo,
} from "./redux/features/todo/todoSlice";

const Todo = () => {
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState("");

  const dispatch = useDispatch();

  const todos = useSelector((state: any) => state.todo.todos);

  const handleSubmit = () => {
    if (!text.trim()) return;

    if (editingId) {
      dispatch(
        updateTodo({
          id: editingId,
          text,
        }),
      );

      setEditingId("");
    } else {
      dispatch(addTodo(text));
    }

    setText("");
  };

  const handleEdit = (id: string, todoText: string) => {
    setEditingId(id);
    setText(todoText);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="todo-container">
      <div className="todo-card">
        <div className="todo-header">
          <h1>📝 Todo list</h1>
          <span className="todo-count">{todos.length} tasks</span>
        </div>

        <div className="input-group">
          <input
            type="text"
            placeholder="Enter a todo..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <button onClick={handleSubmit}>{editingId ? "Update" : "Add"}</button>
        </div>

        <div className="todo-list">
          {todos.length === 0 ? (
            <div className="empty">
              <span>📭</span>
              <p>No Todos Found</p>
              <p style={{ fontSize: "14px", color: "#babec5" }}>
                Add your first task above!
              </p>
            </div>
          ) : (
            todos.map((todo: any) => (
              <div className="todo-item" key={todo.id}>
                <span>{todo.text}</span>

                <div className="actions">
                  <button
                    className="edit"
                    onClick={() => handleEdit(todo.id, todo.text)}
                  >
                    ✏️
                  </button>

                  <button
                    className="delete"
                    onClick={() => dispatch(removeTodo(todo.id))}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Todo;
