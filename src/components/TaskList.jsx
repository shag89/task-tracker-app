import React from 'react'
import { Table } from "react-bootstrap";
import TaskItem from "./TaskItem";

const TaskList = ({ tasks, onToggle, onDelete, onEdit }) => {

    if (tasks.length === 0) return <p>No tasks yet.</p>;

        const priorityOrder = { High: 1, Medium: 2, Low: 3 };
        const sorted = [...tasks].sort(
            (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority] ||
                    new Date(b.createdAt) - new Date(a.createdAt)
  );

  return (
          <Table bordered hover>
                <thead>
                    <tr>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Created</th>
                    <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {sorted.map(task => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onToggle={onToggle}
                        onDelete={onDelete}
                        onEdit={onEdit}
                    />
                    ))}
                </tbody>
    </Table>
  )
}

export default TaskList