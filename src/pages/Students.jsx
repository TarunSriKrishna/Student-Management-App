import { Link } from 'react-router-dom';

const studentData = [
  { id: 1, name: 'Arjun', course: 'BCA' },
  { id: 2, name: 'Priya', course: 'BSc' },
  { id: 3, name: 'Rahul', course: 'MCA' },
];

export default function Students() {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Student List</h2>

      {studentData.map((student) => (
        <div key={student.id}>
          <Link to={`/students/${student.id}`}>
            {student.name} - {student.course}
          </Link>
        </div>
      ))}
    </div>
  );
}