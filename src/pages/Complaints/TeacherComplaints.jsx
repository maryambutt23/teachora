import { useEffect, useState } from "react";
import "./Complaints.css";

function TeacherComplaints() {

  const [data, setData] = useState([]);

  useEffect(() => {

    const all =
      JSON.parse(localStorage.getItem("complaints")) || [];

    const filtered = all.filter(
      (c) => c.role === "teacher"
    );

    setData(filtered);

  }, []);

  return (
    <div className="complaints-page">

      <h1>Teacher Complaints</h1>

      <div className="complaints-list">

        {data.length === 0 ? (
          <p>No teacher complaints found.</p>
        ) : (

          data.map((c) => (

            <div key={c.id} className="complaint-card">

              <span className="role-tag role-teacher">
                Teacher
              </span>

              <p>{c.text}</p>

              <div className="date">
                {c.date}
              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default TeacherComplaints;