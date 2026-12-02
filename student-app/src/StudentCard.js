import React from 'react';

function StudentCard(props) {
  return (
    <tr style={{ borderBottom: '1px solid #ddd', textAlign: 'center' }}>
      <td style={{ padding: '10px' }}>{props.usn}</td>
      <td style={{ padding: '10px' }}>{props.name}</td>
      <td style={{ padding: '10px' }}>{props.branch}</td>
      <td style={{ padding: '10px' }}>{props.cgpa}</td>
    </tr>
  );
}

export default StudentCard;