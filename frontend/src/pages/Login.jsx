import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setRole }) {
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // 🔐 Unique Doctor Credentials
  const doctors = [
    { name: "Dr. Seetha", password: "seetha123" },
    { name: "Dr. Balamurugan", password: "bala456" }
  ];

  const handleLogin = (e) => {
    e.preventDefault();

    if (selectedRole === "patient") {
      localStorage.setItem("role", "patient");
      setRole("patient");
      navigate("/patient");
    }

    if (selectedRole === "doctor") {
      const doctor = doctors.find(
        (d) => d.name === doctorName && d.password === password
      );

      if (!doctor) {
        setError("Invalid doctor name or password");
        return;
      }

      localStorage.setItem("role", "doctor");
      localStorage.setItem("doctorName", doctor.name);
      setRole("doctor");
      navigate("/doctor");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>

        <select
          value={selectedRole}
          onChange={(e) => {
            setSelectedRole(e.target.value);
            setError("");
          }}
          required
        >
          <option value="">Select Role</option>
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
        </select>

        <br /><br />

        {selectedRole === "doctor" && (
          <>
            <select
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
              required
            >
              <option value="">Select Doctor</option>
              {doctors.map((doc, index) => (
                <option key={index} value={doc.name}>
                  {doc.name}
                </option>
              ))}
            </select>

            <br /><br />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <br /><br />
          </>
        )}

        <button type="submit">Login</button>

      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default Login;
