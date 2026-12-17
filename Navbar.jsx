import { Link } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <BriefcaseBusiness size={25} />
        JobConnect
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/jobs">Find Jobs</Link>
        <Link to="/login">Login</Link>
        <Link to="/register" className="nav-button">
          Sign Up
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;