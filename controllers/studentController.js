const studentService = require("../services/studentService");

// Get all students
function getAllStudents(req, res) {
    const students = studentService.getAllStudents();

    res.status(200).json({
        success: true,
        count: students.length,
        data: students
    });
}

// Export the controller function
module.exports = {
    getAllStudents
};
