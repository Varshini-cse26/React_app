import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function DoctorLogin() {
  const navigate = useNavigate();

  const [doctorName, setDoctorName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // 🔐 Unique Doctor Credentials
  const doctors = [
    { name: "Dr. Seetha", password: "seetha123" },
    { name: "Dr. Balamurugan", password: "bala456" }
  ];

  const handleLogin = () => {
    const doctor = doctors.find(
      d => d.name === doctorName && d.password === password
    );

    if (!doctor) {
      setError("Invalid doctor name or password");
      return;
    }

    // ✅ Store logged in doctor
    localStorage.setItem("doctorName", doctor.name);

    navigate("/doctor-dashboard");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Doctor Login</h2>

      <select
        value={doctorName}
        onChange={e => setDoctorName(e.target.value)}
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
        onChange={e => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Login</button>

      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>{error}</p>
      )}
    </div>
  );
}

export default DoctorLogin;
