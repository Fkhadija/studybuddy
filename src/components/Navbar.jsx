import { Link, useLocation } from "react-router-dom";

export default function Navbar(){
  const { pathname } = useLocation();
  const active = (to) => pathname.startsWith(to) ? { background: "rgba(99,102,241,.22)" } : {};
  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="brand">
          <div className="brand-badge" />
          <span>StudyBuddy</span>
        </div>
        <nav>
          <Link style={active("/dashboard")} to="/dashboard">Dashboard</Link>
          <Link style={active("/tasks")} to="/tasks">Tasks</Link>
          <Link style={active("/skills")} to="/skills">Skills</Link>
          <Link style={active("/profile")} to="/profile">Profile</Link>
          <Link className="cta" to="/login">Login</Link>
        </nav>
      </div>
    </header>
  );
}
