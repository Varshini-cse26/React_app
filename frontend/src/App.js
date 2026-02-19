import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";
import DoctorDashboard from "./pages/DoctorDashboard";

function App() {
  const [role, setRole] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    const storedTheme = localStorage.getItem("darkMode");

    if (storedRole) setRole(storedRole);
    if (storedTheme === "true") setDarkMode(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login setRole={setRole} />} />

        <Route
          path="/patient"
          element={
            role === "patient"
              ? <Home darkMode={darkMode} setDarkMode={setDarkMode} />
              : <Navigate to="/" />
          }
        />

        <Route
          path="/doctor"
          element={
            role === "doctor"
              ? <DoctorDashboard darkMode={darkMode} setDarkMode={setDarkMode} />
              : <Navigate to="/" />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
