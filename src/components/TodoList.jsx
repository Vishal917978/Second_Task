import { useState } from "react";

function TodoList({ todos, onToggleTodo, onDeleteTodo, onEditTodo }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = () => {
    if (!editText.trim()) return;
    onEditTodo(editingId, editText.trim());
    setEditingId(null);
    setEditText("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  if (todos.length === 0)
    return <p className="text-center text-gray-500">No tasks yet</p>;

  return (
    <div className="space-y-2">
      {todos.map((todo) => (
        <div
          key={todo.id}
          className="flex justify-between items-center p-2 border rounded hover:bg-gray-50 transition"
        >
          {editingId === todo.id ? (
            <input
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") saveEdit();
                if (e.key === "Escape") cancelEdit();
              }}
              className="flex-1 p-1 border rounded"
              autoFocus
            />
          ) : (
            <span
              onClick={() => onToggleTodo(todo.id)}
              className={`flex-1 cursor-pointer ${todo.completed ? "line-through text-gray-400" : ""}`}
            >
              {todo.text}
            </span>
          )}

          <div className="flex gap-1 ml-2">
            {editingId === todo.id ? (
              <>
                <button
                  onClick={saveEdit}
                  className="px-2 py-1 bg-green-300 hover:bg-green-400 text-white rounded text-sm"
                >
                  Save
                </button>
                <button
                  onClick={cancelEdit}
                  className="px-2 py-1 bg-gray-300 hover:bg-gray-400 text-white rounded text-sm"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => startEdit(todo)}
                  className="px-2 py-1 bg-blue-300 hover:bg-blue-400 text-white rounded text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDeleteTodo(todo.id)}
                  className="px-2 py-1 bg-red-300 hover:bg-red-400 text-white rounded text-sm"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default TodoList;
