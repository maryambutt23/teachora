import { NavLink } from "react-router-dom";
import "./DashboardLayout.css";

function DashboardLayout({ children }) {
  return (
    <div className="dashboard">

      <div className="sidebar">
        <h2 className="logo">Teachora</h2>

        <NavLink to="/" className={({isActive}) => isActive ? "active" : ""}>
          Home
        </NavLink>

        <NavLink to="/teachers" className={({isActive}) => isActive ? "active" : ""}>
          Teachers
        </NavLink>

        <NavLink to="/admin" className={({isActive}) => isActive ? "active" : ""}>
          Admin
        </NavLink>

        <NavLink to="/courses">
         Courses
        </NavLink>

        <NavLink to="/complaints" className={({isActive}) => isActive ? "active" : ""}>
          Complaints
        </NavLink>
      </div>

      <div className="main">
        <div className="topbar">
          Teachora Dashboard
        </div>

        <div className="content">
          {children}
        </div>
      </div>

    </div>
  );
}

export default DashboardLayout;