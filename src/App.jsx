import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import AddTask from "./pages/AddTask";

function App() {

  return (
     <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddTask />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
