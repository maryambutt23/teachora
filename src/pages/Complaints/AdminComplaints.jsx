import { useEffect, useState } from "react";
import "./Complaints.css";

function AdminComplaints() {

  const STORAGE_KEY = "complaints";

  const [data, setData] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // LOAD DATA
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);

    let parsed = [];
    try {
      parsed = stored ? JSON.parse(stored) : [];
      if (!Array.isArray(parsed)) parsed = [];
    } catch {
      parsed = [];
    }

    // add default status if missing
    const normalized = parsed.map((c) => ({
      ...c,
      status: c.status || "pending"
    }));

    setData(normalized);
  }, []);

  // SAVE HELPER
  const saveData = (updated) => {
    setData(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  // DELETE
  const deleteComplaint = (id) => {
    const updated = data.filter((c, i) =>
      c.id ? c.id !== id : i !== id
    );

    saveData(updated);
  };

  // MARK AS RESOLVED
  const markResolved = (id) => {
    const updated = data.map((c, i) => {
      if ((c.id || i) === id) {
        return { ...c, status: "resolved" };
      }
      return c;
    });

    saveData(updated);
  };

  // SAFE MESSAGE
  const getMessage = (c) =>
    c.message || c.text || c.description || c.title || "No message";

  const getRole = (c) => c.role || "user";

  // FILTER + SEARCH
  const filteredData = data
    .filter((c) => {
      if (filter === "all") return true;
      if (filter === "pending") return c.status === "pending";
      if (filter === "resolved") return c.status === "resolved";
      return c.role === filter;
    })
    .filter((c) =>
      getMessage(c).toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="complaints-page">

      <h1>Admin Complaints Dashboard</h1>

      {/* SEARCH */}
      <input
        className="input"
        placeholder="Search complaints..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FILTER */}
      <div style={{ display: "flex", gap: "10px", margin: "15px 0" }}>

        <button onClick={() => setFilter("all")} className="btn-primary">All</button>
        <button onClick={() => setFilter("pending")} className="btn-secondary">Pending</button>
        <button onClick={() => setFilter("resolved")} className="btn-secondary">Resolved</button>
        <button onClick={() => setFilter("student")} className="btn-secondary">Students</button>
        <button onClick={() => setFilter("teacher")} className="btn-secondary">Teachers</button>

      </div>

      {/* LIST */}
      <div className="complaints-list">

        {filteredData.length === 0 ? (
          <div className="complaint-card">
            <p>No complaints found.</p>
          </div>
        ) : (
          filteredData.map((c, i) => {

            const id = c.id || i;

            return (
              <div key={id} className="complaint-card">

                {/* ROLE + STATUS */}
                <div style={{ display: "flex", gap: "10px" }}>

                  <span className={`role-tag ${getRole(c) === "teacher" ? "role-teacher" : ""}`}>
                    {getRole(c)}
                  </span>

                  <span
                    style={{
                      padding: "3px 8px",
                      borderRadius: "10px",
                      fontSize: "12px",
                      background: c.status === "resolved" ? "green" : "orange",
                      color: "white"
                    }}
                  >
                    {c.status}
                  </span>

                </div>

                {/* MESSAGE */}
                <p style={{ marginTop: "10px" }}>
                  <b>{c.title || "Complaint"}</b>
                </p>

                <p>{getMessage(c)}</p>

                {/* DATE */}
                <div className="date">
                  {c.date || new Date(c.time || Date.now()).toLocaleString()}
                </div>

                {/* ACTIONS */}
                <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>

                  <button
                    className="delete-btn"
                    onClick={() => deleteComplaint(id)}
                  >
                    Delete
                  </button>

                  {c.status !== "resolved" && (
                    <button
                      style={{
                        background: "green",
                        color: "white",
                        border: "none",
                        padding: "6px 10px",
                        borderRadius: "8px",
                        cursor: "pointer"
                      }}
                      onClick={() => markResolved(id)}
                    >
                      Mark Resolved
                    </button>
                  )}

                </div>

              </div>
            );
          })
        )}

      </div>

    </div>
  );
}

export default AdminComplaints;