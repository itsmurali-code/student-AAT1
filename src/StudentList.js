import React from 'react';

// Receiving "students" data and the "increaseMarks" function
const StudentList = ({ students, increaseMarks }) => {
  return (
    <React.Fragment>
      <div className="student-container">
        {/* Loop through the students array */}
        {students.map((student) => (
          <div key={student.id} className="student-card">
            <h3>{student.name}</h3>
            <p>Current Marks: <strong>{student.marks}</strong></p>
            
            {/* Button that triggers the function in App.js */}
            <button onClick={() => increaseMarks(student.id)}>
              Add +5 Marks
            </button>
          </div>
        ))}
      </div>
    </React.Fragment>
  );
};

export default StudentList;