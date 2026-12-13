import Link from 'next/link';

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <nav>
        <Link href="/registration">Home </Link>
        <br />

        <Link href="/registration/courses">Courses</Link>
        <br />
        <Link href="/registration/courses/CSC-2106">Course Details</Link>
        <br />
        <Link href="/registration/register">Register</Link>
      </nav>

      {children}
    </div>
  );
}
