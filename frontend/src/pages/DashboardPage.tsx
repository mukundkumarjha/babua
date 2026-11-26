import { useAuth } from "../context/AuthContext";

export function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <div style={{ maxWidth: 640, margin: "4rem auto", fontFamily: "sans-serif" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Dashboard</h2>
        <button onClick={logout}>Logout</button>
      </header>
      <p>Authenticated as: <strong>{user?.email}</strong></p>
      <hr />
      <p>Plug your feature modules into <code>backend/app/api/v1/endpoints/</code> and <code>frontend/src/pages/</code>.</p>
    </div>
  );
}
