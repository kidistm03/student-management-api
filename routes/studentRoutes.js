const express = require("express");
const router = express.Router();

// Import student controller
const studentController = require("../controllers/studentController");

// Get all students
router.get("/", studentController.getAllStudents);

// Get one student by ID
router.get("/:id", studentController.getStudentById);

// Export router
module.exports = router;
