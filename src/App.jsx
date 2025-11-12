// src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Register from "./authpages/register";
import Login from "./authpages/login";
import { useSelector } from "react-redux";

const App = () => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      {/* Protected route example (optional) */}
      <Route
        path="/dashboard"
        element={
          isAuthenticated ? (
            <h2 style={{ textAlign: "center" }}>Welcome to your Dashboard</h2>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
    </Routes>
  );
};

export default App;
