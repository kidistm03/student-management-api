const students = require("../data/students");

// Get all students
function getAllStudents() {
    return students;
}

// Export the function
module.exports = {
    getAllStudents
};
