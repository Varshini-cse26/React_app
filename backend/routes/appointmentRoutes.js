const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");

// ✅ Create appointment
router.post("/", async (req, res) => {
  try {
    const { doctorName, patientName, date, time } = req.body;

    // 🔥 REAL double-book prevention (database level)
    const existing = await Appointment.findOne({
      doctorName,
      date,
      time
    });

    if (existing) {
      return res.status(400).json({
        message: "Slot already booked"
      });
    }

    const newAppointment = new Appointment({
      doctorName,
      patientName,
      date,
      time
    });

    await newAppointment.save();

    res.status(201).json(newAppointment);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Get all appointments
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find();
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
