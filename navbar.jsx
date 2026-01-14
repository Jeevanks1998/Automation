import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between">
      <div className="font-semibold">Recert Automation</div>
      <div className="space-x-4">
        <Link to="/">Dashboard</Link>
        <Link to="/audit-logs">Audit Logs</Link>
        <button onClick={logout} className="text-red-400">
          Logout
        </button>
      </div>
    </nav>
  );
}
