import React,{ useState, useEffect } from "react";
import { Form, Button, Modal } from "react-bootstrap";

const TaskForm = ({ show, handleClose, onSave, initialData }) => {
      const [task, setTask] = useState({ taskTitle: "", description: "", priority: "Medium" });

        useEffect(() => {
                if (initialData) 
                    setTask(initialData);
        }, [initialData]);

        const handleChange = (e) => {
        const { name, value } = e.target;
        setTask({ ...task, [name]: value });
  };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!task.taskTitle.trim()) {
        alert("Title is required");
        return;
        }
       // console.log("handle submit", JSON.stringify(task));
        onSave(task);
        handleClose();
    };

  return (
            <Modal show={show} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>{initialData ? "Edit Task" : "Add Task"}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                        <Form.Label>Title</Form.Label>
                        <Form.Control name="taskTitle" value={task.taskTitle} onChange={handleChange} required />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Description</Form.Label>
                        <Form.Control as="textarea" name="description" rows={3} value={task.description} onChange={handleChange} />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Priority</Form.Label>
                        <Form.Select name="priority" value={task.priority} onChange={handleChange}>
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                        </Form.Select>
                    </Form.Group>
                    <Button variant="primary" type="submit">Save</Button>
                    </Form>
                </Modal.Body>
    </Modal>
  )
}

export default TaskForm;