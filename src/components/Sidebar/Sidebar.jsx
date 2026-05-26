import { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  FaHome,
  FaChalkboardTeacher,
  FaBook,
  FaExclamationCircle,
  FaUserShield,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import "./Sidebar.css";
import { AuthContext } from "../../context/AuthContext";

function Sidebar() {

  const [open, setOpen] = useState(false);

  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const closeSidebar = () => {
    setOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
    closeSidebar();
  };

  return (
    <>

      {/* MOBILE BUTTON */}
      <button
        className="menu-btn"
        onClick={() => setOpen(true)}
      >
        <FaBars />
      </button>

      {/* OVERLAY */}
      {open && (
        <div
          className="overlay"
          onClick={closeSidebar}
        />
      )}

      {/* SIDEBAR */}
      <div className={`sidebar ${open ? "show" : ""}`}>

        {/* TOP */}
        <div className="sidebar-top">

          <h2 className="logo">
            Teach<span>ora</span>
          </h2>

          <button
            className="close-btn"
            onClick={closeSidebar}
          >
            <FaTimes />
          </button>

        </div>

        {/* LINKS */}
        <div className="sidebar-links">

          <NavLink to="/" onClick={closeSidebar}>
            <FaHome />
            Home
          </NavLink>

          <NavLink to="/teachers" onClick={closeSidebar}>
            <FaChalkboardTeacher />
            Teachers
          </NavLink>

          <NavLink to="/courses" onClick={closeSidebar}>
            <FaBook />
            Courses
          </NavLink>

          <NavLink to="/complaints" onClick={closeSidebar}>
            <FaExclamationCircle />
            Complaints
          </NavLink>

          {/* ADMIN LINKS */}
          <NavLink to="/admin" onClick={closeSidebar}>
            <FaUserShield />
            Admin Dashboard
          </NavLink>

          <NavLink to="/admin/complaints" onClick={closeSidebar}>
            <FaExclamationCircle />
            Admin Complaints
          </NavLink>

          {/* LOGOUT */}
          {user && (
            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          )}

        </div>

      </div>

    </>
  );
}

export default Sidebar;