import { Link, Outlet, useLocation } from "react-router-dom";
import './dashboard.css'

export default function Dashboard() {
  const location = useLocation();
  return (
    <div className="dashboard-container">
      {/* Sidebar Navigation */}
      <nav className="sidebar">
        <h1 className="logo">Visiora</h1>
        <div className="nav-links">
          <Link
            to="visitors"
            className={location.pathname.includes("visitors") ? "active" : ""}
          >
            Visitors
          </Link>
          <Link
            to="Analytics"
            className={location.pathname.includes("Analytics") ? "active" : ""}
          >
            Analytics
          </Link>
          <Link
            to="settings"
            className={location.pathname.includes("settings") ? "active" : ""}
          >
            Settings
          </Link>
        </div>
      </nav>
      {/* Main Content */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}