import { Link } from "react-router-dom";
import logo from "../assets/blinker-logo.png";

function Navbar() {
  return (
    <header className="navbar">
      <div className="content-wrapper navbar-content">

        {/* LOGO (CLICKABLE → HOME) */}
        <Link to="/" className="logo">
          <img src={logo} alt="Blinker Logo" style={{ height: "30px" }} />
        </Link>

        <div className="links">
          <Link to="/" className="link">
            Home
          </Link>

          <Link to="/browse" className="link">
            Find Your Car
          </Link>

          <button className="btn-contact">Contact</button>
        </div>

      </div>
    </header>
  );
}

export default Navbar;