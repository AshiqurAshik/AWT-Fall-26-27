export const instant = false;

import { initialCourses, MAX_SEATS } from '../../data';
import { notFound } from 'next/navigation';

export default async function CourseDetail({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const course = initialCourses.find((c) => c.code.replace(' ', '-') === code);

  if (!course) {
    notFound();
  }

  const missingPrereq = course.prereq;

  return (
    <div>
      <h1>Course Details</h1>

      <p>
        <strong>Course Code:</strong> {course.code}
      </p>

      <p>
        <strong>Course Name:</strong> {course.name}
      </p>

      <p>
        <strong>Credits:</strong> {course.credits}
      </p>

      <p>
        <strong>Prerequisite:</strong>{' '}
        {course.prereq.length > 0 ? course.prereq.join(', ') : 'None'}
      </p>

      <p>
        <strong>Seats:</strong> {course.enrolled}/{MAX_SEATS}
      </p>

      <p>
        <strong>Status:</strong>{' '}
        {course.enrolled === MAX_SEATS
          ? 'FULL'
          : `${MAX_SEATS - course.enrolled} seats left`}
      </p>

      <p>
        {missingPrereq.length === 0 ? (
          <strong>Eligible</strong>
        ) : (
          <strong>Not eligible: missing {missingPrereq.join(', ')}</strong>
        )}
      </p>
    </div>
  );
}
