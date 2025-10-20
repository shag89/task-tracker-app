import React,{ useState }  from 'react'
import { useTasks } from "../context/TaskContext";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";

const Home = () => {
   const { tasks, toggleCompletion, deleteTask, updateTask, editingTask, setEditingTask,loading } = useTasks();
   const [showModal, setShowModal] = useState(false);

   //hanles the edit function calls from child components
     const handleEdit = (task) => {
        setEditingTask(task);
        setShowModal(true);
  };
// hanles the close function of the model
   const handleClose = () => {
    setEditingTask(null);
    setShowModal(false);
  };

    const handleSave = (updatedTask) => {
    updateTask(updatedTask);
  };

  if (loading) {
  return <p>Loading tasks...</p>;
}
  return (
     <div>
      <h3>Task List</h3>
      <TaskList
        tasks={tasks}
        onToggle={toggleCompletion}
        onDelete={deleteTask}
        onEdit={handleEdit}
      />

      {editingTask && (
        <TaskForm
          show={showModal}
          handleClose={handleClose}
          onSave={handleSave}
          initialData={editingTask}
        />
      )}
    </div>
  )
}

export default Home;