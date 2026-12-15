const express = require("express");
const router = express.Router();

// Import student controller
const studentController = require("../controllers/studentController");

// Get all students
router.get("/", studentController.getAllStudents);

// Search and filter students
router.get("/search", studentController.searchStudents);

// Get student statistics
router.get("/stats", studentController.getStudentStats);

// Get one student by ID
router.get("/:id", studentController.getStudentById);

// Create a new student
router.post("/", studentController.createStudent);

// Update a student
router.put("/:id", studentController.updateStudent);

// Delete a student
router.delete("/:id", studentController.deleteStudent);

// Export router
module.exports = router;
