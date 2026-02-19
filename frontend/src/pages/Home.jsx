import React, { useState, useEffect } from "react";
import DoctorCard from "../components/DoctorCard";
import BookingModal from "../components/BookingModal";
import NotificationBell from "../components/NotificationBell";
import "../styles/Home.css";

function Home() {
  const doctors = [
    { id: 1, name: "Dr. Seetha", specialization: "General Surgery" },
    { id: 2, name: "Dr. Balamurugan", specialization: "Orthopedic" }
  ];

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointments, setAppointments] = useState(() => {
    const data = localStorage.getItem("appointments");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  const handleBooking = (doctor, patientName, date, time) => {
    const formattedTime = time.slice(0, 5);

    const exists = appointments.some(
      app =>
        app.doctorName === doctor.name &&
        app.date === date &&
        app.time === formattedTime
    );

    if (exists) {
      alert("This slot is already booked");
      return;
    }

    const newAppointment = {
      id: Date.now(),
      doctorName: doctor.name,
      patientName,
      date,
      time: formattedTime,
      status: "Pending"
    };

    setAppointments(prev => [...prev, newAppointment]);

    // 🔔 Doctor notification
    const notifications =
      JSON.parse(localStorage.getItem("notifications")) || [];

    notifications.push({
      id: Date.now(),
      role: "doctor",
      message: `New appointment booked with ${doctor.name} on ${date} at ${formattedTime}`,
      read: false
    });

    localStorage.setItem("notifications", JSON.stringify(notifications));

    setSelectedDoctor(null);
  };

  return (
    <div className="home">
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>Patient Dashboard</h1>
        <NotificationBell role="patient" />
      </div>

      <div className="doctor-grid">
        {doctors.map(doc => (
          <DoctorCard
            key={doc.id}
            doctor={doc}
            onBook={() => setSelectedDoctor(doc)}
          />
        ))}
      </div>

      {selectedDoctor && (
        <BookingModal
          doctor={selectedDoctor}
          close={() => setSelectedDoctor(null)}
          onConfirm={handleBooking}
        />
      )}
    </div>
  );
}

export default Home;
