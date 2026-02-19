import "../styles/Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>🏥 MediCare</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/doctor/login">Doctor Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;
