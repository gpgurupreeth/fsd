//program 5

import React from 'react';
import Header from './Header';
import StudentCard from './StudentCard';

function App() {
  // Static data array
  const students = [
    { usn: "1RN23CS001", name: "Aditi Sharma", branch: "CSE", cgpa: 9.1 },
    { usn: "1RN23CS014", name: "Bharath K", branch: "CSE", cgpa: 8.7 },
    { usn: "1RN23CS032", name: "Chaitra M", branch: "CSE", cgpa: 8.9 },
    { usn: "1RN23CS045", name: "Dhanush P", branch: "CSE", cgpa: 7.8 }
  ];

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', margin: '40px' }}>
      
     
      <Header title="Student Directory - React Components & Props" />

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
        <thead style={{ backgroundColor: '#007BFF', color: 'white' }}>
          <tr>
            <th style={{ padding: '10px' }}>USN</th>
            <th style={{ padding: '12px' }}>Name</th>
            <th style={{ padding: '12px' }}>Branch</th>
            <th style={{ padding: '12px' }}>CGPA</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <StudentCard 
              key={student.usn} 
              usn={student.usn} 
              name={student.name} 
              branch={student.branch} 
              cgpa={student.cgpa} 
            />
          ))}
        </tbody>
      </table>
      
    </div>
  );
}

export default App;