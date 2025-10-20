import React from 'react'
import { Button } from "react-bootstrap";

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  return (
         <tr>
            <td>{task.taskTitle}</td>
            <td>{task.description}</td>
            <td>
                <Button
                variant={task.status === "Completed" ? "success" : "secondary"}
                size="sm"
                onClick={() => onToggle(task.id)}
                >
                {task.status}
                </Button>
            </td>
            <td>{task.priority}</td>
            <td>{new Date(task.createdAt).toLocaleString()}</td>
            <td>
                <Button variant="warning" size="sm" className="me-2" onClick={() => onEdit(task)}>
                Edit
                </Button>
                <Button variant="danger" size="sm" onClick={() => onDelete(task.id)}>
                Delete
                </Button>
            </td>
    </tr>
  )
}

export default TaskItem