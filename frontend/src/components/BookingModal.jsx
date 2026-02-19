import React, { useState } from "react";
import "../styles/Home.css";

function BookingModal({ doctor, close, onConfirm }) {

  const [patientName, setPatientName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // ✅ Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = () => {
    if (!patientName.trim() || !date || !time) {
      alert("Please fill all fields");
      return;
    }

    onConfirm(doctor, patientName.trim(), date, time);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>Book Appointment with {doctor.name}</h2>

        <input
          type="text"
          placeholder="Enter Patient Name"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
        />

        {/* ✅ Date cannot be past */}
        <input
          type="date"
          min={today}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <div className="modal-buttons">
          <button className="approve-btn" onClick={handleSubmit}>
            Confirm Booking
          </button>

          <button className="reject-btn" onClick={close}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}

export default BookingModal;
