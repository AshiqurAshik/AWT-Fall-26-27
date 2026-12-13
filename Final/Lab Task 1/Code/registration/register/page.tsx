'use client';

import { useState } from 'react';
import { student, initialCourses, MAX_CREDITS, MAX_SEATS } from '../data';

type Course = (typeof initialCourses)[number];

function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (course: Course) => void;
}) {
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length > 0 ? course.prereq.join(', ') : 'None'}</td>
      <td>
        {course.enrolled}/{MAX_SEATS}
        <br />
        {course.enrolled === MAX_SEATS
          ? 'FULL'
          : `${MAX_SEATS - course.enrolled} seats left`}
      </td>
      <td>
        <button onClick={() => onTake(course)}>Take</button>
      </td>
    </tr>
  );
}

function RegisteredList({
  registered,
  onDrop,
}: {
  registered: Course[];
  onDrop: (code: string) => void;
}) {
  return (
    <div>
      <h2>Registered Courses</h2>

      {registered.length === 0 ? (
        <p>No courses registered.</p>
      ) : (
        <ul>
          {registered.map((course) => (
            <li key={course.code}>
              {course.code} - {course.name} ({course.credits} credits)
              <button onClick={() => onDrop(course.code)}>Drop</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState({
    text: '',
    type: '',
  });

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  const handleTake = (course: Course) => {
    if (registered.some((c) => c.code === course.code)) {
      setMessage({
        text: `You have already taken ${course.code}.`,
        type: 'error',
      });
      return;
    }

    const missingPrereq = course.prereq.find(
      (p) => !student.completed.includes(p),
    );

    if (missingPrereq) {
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missingPrereq}.`,
        type: 'error',
      });
      return;
    }

    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${course.code} is FULL (40/40).`,
        type: 'error',
      });
      return;
    }

    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is 17 (you have ${totalCredits} cr).`,
        type: 'error',
      });
      return;
    }

    setRegistered([...registered, course]);

    setCourses(
      courses.map((c) =>
        c.code === course.code ? { ...c, enrolled: c.enrolled + 1 } : c,
      ),
    );

    setMessage({
      text: `${course.code} registered successfully.`,
      type: 'success',
    });
  };

  const handleDrop = (code: string) => {
    setRegistered(registered.filter((c) => c.code !== code));

    setCourses(
      courses.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c,
      ),
    );
  };

  return (
    <div>
      <h1>Course Registration</h1>

      <h2>Offered Courses</h2>

      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((course) => (
            <CourseRow key={course.code} course={course} onTake={handleTake} />
          ))}
        </tbody>
      </table>

      <RegisteredList registered={registered} onDrop={handleDrop} />

      <h3>
        Total credits: {totalCredits} / {MAX_CREDITS}
      </h3>

      {message.text && (
        <p
          style={{
            color: message.type === 'success' ? 'green' : 'red',
          }}
        >
          {message.text}
        </p>
      )}
    </div>
  );
}
