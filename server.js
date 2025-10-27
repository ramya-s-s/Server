// server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// -------------------------------
// Hostel Management – In-memory data
// -------------------------------
let students = [
  {
    regNo: "H001",
    name: "Ramya",
    roomNo: "A101",
    block: "A",
    year: 2,
    phone: "9876543210",
  },
  {
    regNo: "H002",
    name: "Jothika",
    roomNo: "B202",
    block: "B",
    year: 3,
    phone: "9123456780",
  },
];

// -------------------------------
// Root
// -------------------------------
app.get("/", (req, res) => {
  res.send("Hostel Management API (Array Version)");
});

// -------------------------------
// Get all students
// -------------------------------
app.get("/students", (req, res) => {
  res.json(students);
});

// -------------------------------
// Get single student by regNo
// -------------------------------
app.get("/students/:regNo", (req, res) => {
  const regNo = req.params.regNo;
  const student = students.find((s) => s.regNo === regNo);
  if (!student) {
    return res.status(404).json({ msg: "Student Not Found" });
  }
  res.json(student);
});

// -------------------------------
// Add new student
// -------------------------------
app.post("/students", (req, res) => {
  const { regNo, name, roomNo, block, year, phone } = req.body;

  // Check if exists
  const existing = students.find((s) => s.regNo === regNo);
  if (existing) {
    return res.status(400).json({ msg: "Student with this regNo already exists" });
  }

  const newStudent = { regNo, name, roomNo, block, year, phone };
  students.push(newStudent);
  res.json({ student: newStudent, msg: "Student added successfully" });
});

// -------------------------------
// Update student (by regNo)
// -------------------------------
app.put("/students/:regNo", (req, res) => {
  const regNo = req.params.regNo;
  const index = students.findIndex((s) => s.regNo === regNo);

  if (index === -1) {
    return res.status(404).json({ msg: "Student Not Found" });
  }

  // Update only given fields
  students[index] = { ...students[index], ...req.body };
  res.json({ msg: "Student updated successfully", student: students[index] });
});

// -------------------------------
// Delete student by regNo
// -------------------------------
app.delete("/students/:regNo", (req, res) => {
  const regNo = req.params.regNo;
  const index = students.findIndex((s) => s.regNo === regNo);

  if (index === -1) {
    return res.status(404).json({ msg: "Student Not Found" });
  }

  students.splice(index, 1);
  res.json({ msg: "Student deleted successfully" });
});

// -------------------------------
// Start server
// -------------------------------
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server Started at Port ${PORT}`);
});
