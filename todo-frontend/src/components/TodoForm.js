import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

function TodoForm({ show, onHide, onSave, todo }) {
  const [title, setTitle] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
      setIsComplete(todo.isComplete);
    } else {
      setTitle("");
      setIsComplete(false);
    }
  }, [todo]);

  const handleSubmit = () => {
    onSave({ ...todo, title, isComplete });
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>{todo ? "Edit Todo" : "Add New Todo"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Check
              type="checkbox"
              label="Completed"
              checked={isComplete}
              onChange={(e) => setIsComplete(e.target.checked)}
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Cancel</Button>
        <Button variant="primary" onClick={handleSubmit}>
          {todo ? "Update" : "Add"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default TodoForm;
