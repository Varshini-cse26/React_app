import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./DoctorDashboard.css";

function DoctorDashboard({ darkMode, setDarkMode }) {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);

  const doctorName = localStorage.getItem("doctorName") || "Doctor";

  useEffect(() => {
    const storedAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(storedAppointments);
  }, []);

  const updateStatus = (index, status) => {
    const updated = [...appointments];
    updated[index].status = status;
    setAppointments(updated);
    localStorage.setItem("appointments", JSON.stringify(updated));
  };

  const logout = () => {
    localStorage.removeItem("role");
    navigate("/");
  };

  const pendingCount = appointments.filter(a => a.status === "Pending").length;
  const approvedCount = appointments.filter(a => a.status === "Approved").length;
  const rejectedCount = appointments.filter(a => a.status === "Rejected").length;

  return (
    <div className={`dashboard ${darkMode ? "dark" : ""}`}>

      {/* Sidebar */}
      <div className="sidebar">
        <h2>🩺 MedCare</h2>
        <p className="welcome">Welcome, {doctorName}</p>

        <button onClick={() => setDarkMode(!darkMode)} className="sidebar-btn">
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>

        <button onClick={logout} className="sidebar-btn logout">
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content">

        <div className="topbar">
          <h1>Doctor Dashboard</h1>
        </div>

        {/* Stats Cards */}
        <div className="cards">
          <div className="card total">
            <h3>Total</h3>
            <p>{appointments.length}</p>
          </div>

          <div className="card pending">
            <h3>Pending</h3>
            <p>{pendingCount}</p>
          </div>

          <div className="card approved">
            <h3>Approved</h3>
            <p>{approvedCount}</p>
          </div>

          <div className="card rejected">
            <h3>Rejected</h3>
            <p>{rejectedCount}</p>
          </div>
        </div>

        {/* Appointment Table */}
        <div className="table-container">
          <h2>Appointments</h2>

          {appointments.length === 0 ? (
            <p>No appointments yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((app, index) => (
                  <tr key={index}>
                    <td>{app.name}</td>
                    <td>{app.date}</td>
                    <td>{app.time}</td>
                    <td>
                      <span className={`status ${app.status?.toLowerCase()}`}>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      {app.status === "Pending" && (
                        <>
                          <button
                            className="approve-btn"
                            onClick={() => updateStatus(index, "Approved")}
                          >
                            Approve
                          </button>
                          <button
                            className="reject-btn"
                            onClick={() => updateStatus(index, "Rejected")}
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
}

export default DoctorDashboard;
