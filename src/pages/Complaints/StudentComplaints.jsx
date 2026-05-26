import { useEffect, useState } from "react";
import "./Complaints.css";

function StudentComplaints() {

  const [data, setData] = useState([]);

  useEffect(() => {

    const all =
      JSON.parse(localStorage.getItem("complaints")) || [];

    const filtered = all.filter(
      (c) => c.role === "student"
    );

    setData(filtered);

  }, []);

  return (
    <div className="complaints-page">

      <h1>Student Complaints</h1>

      <div className="complaints-list">

        {data.length === 0 ? (
          <p>No student complaints found.</p>
        ) : (

          data.map((c) => (

            <div key={c.id} className="complaint-card">

              <span className="role-tag">
                Student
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

export default StudentComplaints;