import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import StudentList from './StudentList';
import './App.css'; // We will edit this in the next step

function App() {
  // 1. Initialize State with 5 students
  const [students, setStudents] = useState([
    { id: 1, name: "Ethan Hunt", marks: 85 },
    { id: 2, name: "Pete Maverick", marks: 72 },
    { id: 3, name: "Murali", marks: 90 },
    { id: 4, name: "Aishwarya", marks: 65 },
    { id: 5, name: "Subramanya ", marks: 78 }
  ]);

  // 2. Function to increase marks
  // This function looks for the student ID and adds +5 to their marks
  const increaseMarks = (id) => {
    const updatedStudents = students.map((student) => {
      if (student.id === id) {
        // Create a copy of the student with updated marks
        return { ...student, marks: student.marks + 5 }; 
      }
      return student;
    });
    setStudents(updatedStudents);
  };

  return (
    <div className="App">
      {/* Pass title to Header */}
      <Header title="Class X - Grade Sheet" />
      
      <main>
        {/* Pass student data and the function to StudentList */}
        <StudentList students={students} increaseMarks={increaseMarks} />
      </main>

      {/* Pass year to Footer */}
      <Footer year={2025} />
    </div>
  );
}

export default App;