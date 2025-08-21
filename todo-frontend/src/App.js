import React, { useEffect, useState } from "react";
import { Container, Card, Button } from "react-bootstrap";
import axios from "axios";

import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";
import ConfirmModal from "./components/ConfirmModal";

function App() {
  const API_URL = "https://localhost:7282/api/todo";

  const [todos, setTodos] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deletingTodo, setDeletingTodo] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const response = await axios.get(API_URL);
    setTodos(response.data);
  };

  const handleSave = async (todo) => {
    if (todo.id) {
      await axios.put(`${API_URL}/${todo.id}`, todo);
    } else {
      await axios.post(API_URL, todo);
    }
    fetchTodos();
  };

  const handleDelete = async () => {
    await axios.delete(`${API_URL}/${deletingTodo.id}`);
    setShowConfirm(false);
    fetchTodos();
  };

  return (
    <Container className="mt-5" style={{ maxWidth: "700px" }}>
      <Card className="p-4 shadow-sm">
        <h2 className="text-center mb-4">📝 ToDo App</h2>
        <Button
          variant="primary"
          className="mb-3"
          onClick={() => { setEditingTodo(null); setShowForm(true); }}
        >
          Add New Todo
        </Button>

        <TodoList
          todos={todos}
          onEdit={(todo) => { setEditingTodo(todo); setShowForm(true); }}
          onDelete={(todo) => { setDeletingTodo(todo); setShowConfirm(true); }}
        />

        {/* Add/Edit Modal */}
        <TodoForm
          show={showForm}
          onHide={() => setShowForm(false)}
          onSave={handleSave}
          todo={editingTodo}
        />

        {/* Delete Confirmation Modal */}
        <ConfirmModal
          show={showConfirm}
          onHide={() => setShowConfirm(false)}
          onConfirm={handleDelete}
          message={`Are you sure you want to delete "${deletingTodo?.title}"?`}
        />
      </Card>
    </Container>
  );
}

export default App;
