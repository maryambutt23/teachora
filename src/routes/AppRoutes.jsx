import { Routes, Route, Navigate } from "react-router-dom";

/* PUBLIC PAGES */
import Home from "../pages/Home/Home";
import Teachers from "../pages/Teachers/Teachers";
import TeacherDetails from "../pages/Teachers/TeacherDetails";
import Courses from "../pages/Courses/Courses";

/* ENROLLMENTS */
import Enrollments from "../pages/Enrollments/Enrollments";

/* ADMIN */
import AdminLogin from "../pages/Admin/AdminLogin";
import Admin from "../pages/Admin/Admin";

/* COMPLAINTS */
import Complaints from "../pages/Complaints/Complaints";
import AdminComplaints from "../pages/Complaints/AdminComplaints";

/* PROTECTED */
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {

  return (
    <Routes>

      {/* ================= PUBLIC ================= */}
      <Route path="/" element={<Home />} />

      <Route path="/teachers" element={<Teachers />} />
      <Route path="/teachers/:id" element={<TeacherDetails />} />

      <Route path="/courses" element={<Courses />} />

      {/* ================= LEARNING ================= */}
      <Route path="/my-learning" element={<Enrollments />} />

      {/* ================= COMPLAINTS ================= */}
      <Route path="/complaints" element={<Complaints />} />

      {/* ================= ADMIN ================= */}
      <Route path="/admin/login" element={<AdminLogin />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <Admin />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/complaints"
        element={
          <ProtectedRoute>
            <AdminComplaints />
          </ProtectedRoute>
        }
      />

      {/* ================= FUTURE UPGRADE (OPTIONAL) ================= */}
      {/* This is optional but recommended for next step */}
      {/* 
      <Route
        path="/admin/enrollments"
        element={
          <ProtectedRoute>
            <AdminEnrollments />
          </ProtectedRoute>
        }
      />
      */}

      {/* ================= FALLBACK ================= */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}

export default AppRoutes;