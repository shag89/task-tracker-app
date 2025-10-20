import React from 'react';
import { Toast, ToastContainer } from "react-bootstrap";

const ToastMessage = ({ message,type}) => {

  // Determine background color based on type
  const getBgColor = () => {
    switch (type) {
      case "success":
        return "success";
      case "error":
        return "danger";
      case "warning":
        return "warning";
      case "info":
      default:
        return "info";
    }
  };

  return (
   <ToastContainer position="bottom-end" className="p-3">
      <Toast bg={getBgColor()} show={true}>
        <Toast.Body className="text-white fw-bold">{message}</Toast.Body>
      </Toast>
    </ToastContainer>
  )
}

export default ToastMessage