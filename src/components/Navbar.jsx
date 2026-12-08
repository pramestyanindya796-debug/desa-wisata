
import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { label: "Home", path: "/" },
    { label: "Tentang", path: "/tentang" },
    { label: "Budaya", path: "/budaya" },
    { label: "Galeri", path: "/galeri" },
    { label: "Kontak", path: "/kontak" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* LOGO */}
        <NavLink
          to="/"
          className="navbar-logo"
          onClick={closeMenu}
        >
          <div className="logo-icon">🌿</div>

          <div className="logo-text">
            <h2>DESA WISATA</h2>
            <span>PRAMBANAN</span>
          </div>
        </NavLink>

        {/* MENU NAVIGASI */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  isActive ? "active-link" : ""
                }
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* MENU HAMBURGER */}
        <button
          className={`menu-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Buka menu navigasi"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
