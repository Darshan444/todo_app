import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import TaskManager from "../pages/TaskManager";

// Add more pages as your app grows
export default function AppRoutes() {
  return (
    <Routes>
      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/tasks" replace />} />

      {/* Task Manager Route */}
      <Route path="/tasks" element={<TaskManager />} />
    </Routes>
  );
}
