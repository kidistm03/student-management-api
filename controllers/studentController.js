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

// Get one student by ID
function getStudentById(req, res) {
    const id = req.params.id;

    const student = studentService.getStudentById(id);

    // Check if student exists
    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    res.status(200).json({
        success: true,
        data: student
    });
}

// Export controller functions
module.exports = {
    getAllStudents,
    getStudentById
};
