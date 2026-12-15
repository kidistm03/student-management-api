const students = require("../data/students");

// Get all students
function getAllStudents() {
    return students;
}

// Get one student by ID
function getStudentById(id) {
    return students.find(student => student.id === Number(id));
}

// Create a new student
function createStudent(studentData) {
    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(student => student.id)) + 1
            : 1,
        ...studentData
    };

    students.push(newStudent);

    return newStudent;
}

// Export service functions
module.exports = {
    getAllStudents,
    getStudentById,
    createStudent
};
