const express = require("express");
const router = express.Router();

// Import student controller
const studentController = require("../controllers/studentController");

// Get all students
router.get("/", studentController.getAllStudents);

// Export router
module.exports = router;
