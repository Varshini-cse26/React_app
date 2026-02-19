function DoctorCard({ doctor, onBook }) {
  return (
    <div className="doctor-card">
      <h3>👨‍⚕️ {doctor.name}</h3>
      <p>{doctor.specialization}</p>
      <button onClick={onBook}>Book Appointment</button>
    </div>
  );
}

export default DoctorCard;
