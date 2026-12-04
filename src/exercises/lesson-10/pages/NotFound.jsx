import { Link, useLocation } from 'react-router-dom';

export default function NotFound() {
  // Get the current pathname
  const { pathname } = useLocation();

  return (
    <section>
      <h2>404: Not Found</h2>

      {/* Display the invalid path */}
      <p>
        Invalid path: <code>{pathname}</code>
      </p>

      {/* Link back to Home */}
      <Link to="/lessons/lesson-10">Go Home</Link>
    </section>
  );
}
