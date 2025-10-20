import React,{ useState } from 'react';
import TaskForm from "../components/TaskForm";
import { useTasks } from "../context/TaskContext";

const AddTask = () => {
     const { addTask } = useTasks();
     const [showModal, setShowModal] = useState(true);

     const handleClose = () => setShowModal(false);
  return (
     <TaskForm
      show={showModal}
      handleClose={handleClose}
      onSave={addTask}
    />
  )
}

export default AddTask;