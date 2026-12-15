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

// Update an existing student
function updateStudent(id, updatedData) {
    const student = getStudentById(id);

    if (!student) {
        return null;
    }

    Object.assign(student, updatedData);

    return student;
}


// Delete a student
function deleteStudent(id) {
    const studentIndex = students.findIndex(
        student => student.id === Number(id)
    );

    if (studentIndex === -1) {
        return null;
    }

    const deletedStudent = students.splice(studentIndex, 1);

    return deletedStudent[0];
}

// Export service functions
module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};
