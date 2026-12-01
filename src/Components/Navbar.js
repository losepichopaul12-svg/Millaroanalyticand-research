import { Outlet, Link } from "react-router-dom";
import { FiHome, FiInfo, FiBriefcase, FiUsers, FiMail } from "react-icons/fi";
import "./Navbar.css";

function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-white custom -navbar">
        <div className="container">
          {/* Logo + Brand Name -> Back Home */}
          <Link
            className="navbar-brand d-flex align-items-center gap-2 navbar-brand-link"
            to="/Home"
          >
            <img
              src="/favicon.png"
              alt="Milaro Data Research Logo"
              className="navbar-logo"
            />
            <span>Millaro Analytic And Research</span>
          </Link>

          {/* Hamburger Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link navbar-item-link fw-bold d-flex align-items-center" to="/Home">
                  <FiHome className="me-2" />
                  <span>Home</span>
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link navbar-item-link fw-bold d-flex align-items-center" to="/Aboutus">
                  <FiInfo className="me-2" />
                  <span>About Us</span>
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link navbar-item-link fw-bold d-flex align-items-center" to="/Ourservices">
                  <FiBriefcase className="me-2" />
                  <span>Services</span>
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link navbar-item-link fw-bold d-flex align-items-center" to="/Team">
                  <FiUsers className="me-2" />
                  <span>Team</span>
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link navbar-item-link fw-bold d-flex align-items-center" to="/Contactus">
                  <FiMail className="me-2" />
                  <span>Contact us</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <Outlet />
    </>
  );
}

export default Navbar;