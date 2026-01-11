"use client";

import { useEffect, useState } from "react";

interface Todo {
  _id: string;
  title: string;
  description: string;
  status: boolean;
}

export default function TodoCrudUI() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  // FETCH ALL
const fetchTodos = async () => {
  const res = await fetch("http://localhost:5000/api/todos");
  const result = await res.json();

  setTodos(result.data);
};

  useEffect(() => {
    fetchTodos();
  }, []);

  // CREATE / UPDATE
  const handleSubmit = async () => {
    if (!title || !description) return;

    if (editingId) {
      await fetch(`http://localhost:5000/api/todos/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });
    } else {
      await fetch("http://localhost:5000/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });
    }

    setTitle("");
    setDescription("");
    setEditingId(null);
    fetchTodos();
  };

  // DELETE
  const handleDelete = async (id: string) => {
    await fetch(`http://localhost:5000/api/todos/${id}`, {
      method: "DELETE",
    });
    fetchTodos();
  };

  // EDIT
  const handleEdit = (todo: Todo) => {
    setEditingId(todo._id);
    setTitle(todo.title);
    setDescription(todo.description);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Todo CRUD</h1>

      {/* FORM */}
      <div className="bg-white shadow p-4 rounded mb-6">
        <input
          className="w-full border p-2 mb-3 rounded"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="w-full border p-2 mb-3 rounded"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {editingId ? "Update Todo" : "Add Todo"}
        </button>
      </div>

      {/* LIST */}
      <div className="space-y-4">
        {todos.map((todo) => (
          <div
            key={todo._id}
            className="flex justify-between items-center bg-gray-50 p-4 rounded shadow"
          >
            <div>
              <h3 className="font-semibold">{todo.title}</h3>
              <p className="text-sm text-gray-600">{todo.description}</p>
            </div>
            <div className="space-x-2">
              <button
                onClick={() => handleEdit(todo)}
                className="px-3 py-1 bg-yellow-500 text-white rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(todo._id)}
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
