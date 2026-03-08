import { useLocation, Link } from "react-router-dom";

export default function NotFound() {
  const location = useLocation();

  return (
    <div className="not-found">
      <h1>404 - Page Not Found</h1>
      <p>The requested URL <strong>{location.pathname}</strong> does not exist.</p>
      <Link to="/">Go Back to Home</Link>
    </div>
  );
}
