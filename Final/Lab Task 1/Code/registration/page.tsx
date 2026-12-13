import Link from 'next/link';
import { student } from './data';

export default function Home() {
  return (
    <div>
      <h1>Welcome to AIUB Course Registration System</h1>

      <h2>Student Information</h2>
      <p>Name: {student.name}</p>
      <p>ID: {student.id}</p>

      <h2>Completed Courses</h2>
      <ul>
        {student.completed.map((course) => (
          <li key={course}>{course}</li>
        ))}
      </ul>

      <h2>Registration Rules</h2>
      <ol>
        <li>No duplicate courses.</li>
        <li>Prerequisites must be completed.</li>
        <li>Course must have an available seat (maximum 40 students).</li>
        <li>Total registered credits must not exceed 17.</li>
      </ol>

      <Link href="/registration/register">Start Registration</Link>
    </div>
  );
}
