import { useEffect, useState } from "react";
import "./Admin.css";

function Admin() {

  const [complaints, setComplaints] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  const STORAGE_KEY = "enrollments";

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {

    const c = JSON.parse(localStorage.getItem("complaints")) || [];
    const e = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    setComplaints(Array.isArray(c) ? c : []);
    setEnrollments(Array.isArray(e) ? e : []);
  };

  // DELETE ENROLLMENT
  const deleteEnrollment = (index) => {

    const updated = enrollments.filter((_, i) => i !== index);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    setEnrollments(updated);
  };

  return (
    <div className="admin-page">

      {/* KEEP YOUR ORIGINAL TITLE STYLE */}
      <h1 className="admin-title">Admin Dashboard</h1>

      {/* ================= COMPLAINTS ================= */}
      <div className="dashboard-section">

        <h2>Complaints</h2>
        <p>Total: {complaints.length}</p>

        {complaints.length === 0 ? (
          <p>No complaints found</p>
        ) : (
          complaints.map((c, i) => (
            <div key={i} className="recent-item">
              <strong>{c.role}</strong>
              <p>{c.title}</p>
              <p>{c.description}</p>
            </div>
          ))
        )}

      </div>

      {/* ================= ENROLLMENTS ================= */}
      <div className="dashboard-section">

        <h2>Student Enrollments</h2>
        <p>Total: {enrollments.length}</p>

        {enrollments.length === 0 ? (
          <p>No enrollments yet</p>
        ) : (
          enrollments.map((e, i) => (
            <div key={i} className="recent-item">

              <strong>{e.studentName}</strong>

              <p>Email: {e.studentEmail}</p>
              <p>Phone: {e.studentPhone}</p>
              <p>Address: {e.studentAddress}</p>

              <hr />

              <p><b>Course:</b> {e.itemTitle}</p>
              <p><b>Subject:</b> {e.subject}</p>
              <p><b>Teacher:</b> {e.teacherName}</p>

              <small>{new Date(e.time).toLocaleString()}</small>

              <br />

              <button
                onClick={() => deleteEnrollment(i)}
                style={{
                  marginTop: "10px",
                  background: "#ef4444",
                  color: "white",
                  padding: "6px 12px",
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer"
                }}
              >
                Delete
              </button>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Admin;