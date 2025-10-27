// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const connectDB = async () => {
  try {
    const conn = await mongoose.connect("mongodb://127.0.0.1:27017/hostelDB");
    console.log("Connected Mongo DB " + conn.connection.name);
  } catch (e) {
    console.log("Error" + e.message);
  }
};
connectDB();

// Student schema for Hostel Management
const studentSchema = new mongoose.Schema({
  regNo: { type: String, required: true, unique: true }, // registration number
  name: String,
  roomNo: String,
  block: String,
  year: Number,
  phone: String
});

const Student = mongoose.model("Student", studentSchema);

// Root
app.get("/", (req, res) => {
  res.send("Hostel Management API");
});

// Get all students
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find({}, { __v: 0, _id: 0 });
    res.json(students);
  } catch (err) {
    console.log("Error" + err.message);
    res.status(500).json({ msg: err.message });
  }
});

// Get single student by regNo
app.get("/students/:regNo", async (req, res) => {
  const regNo = req.params.regNo;
  try {
    const student = await Student.findOne({ regNo }, { __v: 0, _id: 0 });
    if (!student) {
      return res.status(404).json({ msg: "Student Not Found" });
    }
    res.json(student);
  } catch (err) {
    console.log("Error" + err.message);
    res.status(500).json({ msg: err.message });
  }
});

// Add new student
app.post("/students", async (req, res) => {
  const { regNo, name, roomNo, block, year, phone } = req.body;
  try {
    const existing = await Student.findOne({ regNo });
    if (existing) {
      return res.status(400).json({ msg: "Student with this regNo already exists" });
    }
    const newStudent = new Student({ regNo, name, roomNo, block, year, phone });
    await newStudent.save();
    res.json({ student: newStudent, msg: "Student added successfully" });
  } catch (err) {
    console.log("Error" + err.message);
    res.status(500).json({ msg: err.message });
  }
});

// Update student (by regNo) - partial update allowed
app.put("/students/:regNo", async (req, res) => {
  const regNo = req.params.regNo;
  try {
    const result = await Student.updateOne({ regNo }, { $set: req.body });
    if (result.matchedCount === 0) {
      return res.status(404).json({ err: "Student Not Found" });
    }
    res.json({ msg: "Student updated successfully" });
  } catch (err) {
    console.log("Error" + err.message);
    res.status(500).json({ msg: err.message });
  }
});

// Delete student by regNo
app.delete("/students/:regNo", async (req, res) => {
  const regNo = req.params.regNo;
  try {
    const result = await Student.deleteOne({ regNo });
    if (result.deletedCount === 0) {
      return res.status(404).json({ err: "Student Not Found" });
    }
    res.json({ msg: "Student deleted successfully" });
  } catch (err) {
    console.log("Error" + err.message);
    res.status(500).json({ msg: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server Started at Port 3000");
});
