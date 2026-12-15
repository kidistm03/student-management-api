const students = require("../data/students");

// Get all students
function getAllStudents() {
    return students;
}

// Get one student by ID
function getStudentById(id) {
    return students.find(student => student.id === Number(id));
}

// Export service functions
module.exports = {
    getAllStudents,
    getStudentById
};
