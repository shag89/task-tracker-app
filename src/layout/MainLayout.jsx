import React from 'react'
import { Container, Navbar, Nav } from "react-bootstrap";
import { Outlet, Link } from "react-router-dom";
import ToastMessage from "../components/ToastMessage";
import { useTasks } from "../context/TaskContext";

const MainLayout = () => {
     const { toast } = useTasks();
  return (
        <>
         <Navbar bg="dark" variant="dark" expand="lg">
            <Container>
            <Navbar.Brand as={Link} to="/">Task Manager</Navbar.Brand>
            <Nav className="me-auto">
                <Nav.Link as={Link} to="/">Home</Nav.Link>
                <Nav.Link as={Link} to="/add">Add Task</Nav.Link>
            </Nav>
            </Container>
        </Navbar>

        <Container className="mt-4">
            <Outlet /> {/* All the child componenets will appear here*/}
        </Container>

        {toast && <ToastMessage message={toast} />}
        </>
  )
}

export default MainLayout;