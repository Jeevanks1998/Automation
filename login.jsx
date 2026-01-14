import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();

  return (
    <div className="h-screen flex items-center justify-center">
      <button
        onClick={() => login("admin@example.com")}
        className="bg-blue-600 text-white px-6 py-2 rounded"
      >
        Login as Admin
      </button>
    </div>
  );
}
