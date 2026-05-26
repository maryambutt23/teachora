
import { useEffect, useState } from "react";
import "./Enrollments.css";

function Enrollments() {

  const [enrollments, setEnrollments] = useState([]);

  const STORAGE_KEY = "enrollments";

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    setEnrollments(Array.isArray(data) ? data : []);
  }, []);

  const remove = (id) => {

    const updated = enrollments.filter(i => i.id !== id);

    setEnrollments(updated);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <div className="enroll-page">

      <h1>My Learning</h1>

      {enrollments.length === 0 ? (
        <p>No enrollments yet</p>
      ) : (

        <div className="enroll-grid">

          {enrollments.map((item) => (

            <div key={item.id} className="enroll-card">

              <span>{item.type}</span>

              <h3>{item.title || item.name}</h3>

              <p>{item.subject}</p>

              {item.teacher && <p>👨‍🏫 {item.teacher}</p>}

              <button onClick={() => remove(item.id)}>
                Remove
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Enrollments;