import React,{ createContext, useContext, useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";

const TaskContext = createContext();
export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {

  const [tasks, setTasks] = useState([]);  //store all the task
  const [toast, setToast] = useState(null);
  const [editingTask, setEditingTask] = useState(null); // to show/hide the edit modal
  const [loading, setLoading] = useState(false);

    const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

    // Load tasks from API
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get("Tasks/GetAllTasks");
      setTasks(res.data);
    } catch (err) {
      console.error("Fetch failed:", err);
      showToast("Failed to load tasks!");
    } finally {
      setLoading(false);
    }
  };

    // Add new task
  const addTask = async (task) => {
    try {
        const res = await axiosClient.post("Tasks/CreateTask", task);
        setTasks([res.data, ...tasks]);
        //console.log("Responce of create",JSON.stringify(res.data));
        showToast("Task added successfully!");
        }
         catch (err) {
      console.error("Add failed:", err);
      showToast("Failed to add task!");
    }
  };

    // Update existing task
  const updateTask = async (task) => {
    try {
      const res = await axiosClient.put(`Tasks/UpdateTask/${task.id}`, task);
      //setTasks(tasks.map(t => (t.id === task.id ? res.data : t)));
      showToast("Task updated!");
      fetchTasks();
    } catch (err) {
      console.error("Update failed:", err);
      showToast("Failed to update task!");
    }
  };

    // Delete task
  const deleteTask = async (id) => {
    try {
      await axiosClient.delete(`Tasks/DeleteTask/${id}`);
      setTasks(tasks.filter(t => t.id !== id));
      showToast("Task deleted!");
    } catch (err) {
      console.error("Delete failed:", err);
      showToast("Failed to delete task!");
    }
  };

    // Toggle completion
  const toggleCompletion = async (id) => {
    try {
      const res = await axiosClient.patch(`Tasks/toggleTask/${id}`);
      //setTasks(tasks.map(t => (t.id === id ? res.data : t)));
       fetchTasks();
      showToast("Task status updated!");
    } catch (err) {
      console.error("Toggle failed:", err);
      showToast("Failed to update status!");
    }
  };

    useEffect(() => {
    //load the task in the initial load
    fetchTasks();
  }, []);

  // Exporting values and methods for extrnal usage
    const value = {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleCompletion,
    fetchTasks,
    toast,
    editingTask,
    setEditingTask,
    loading,
  };

   return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};