import { useState, useEffect } from "react";

import "./Complaints.css";

function Complaints() {

  const [text, setText] = useState("");
  const [role, setRole] = useState("student");
  const [list, setList] = useState([]);

  // LOAD
  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("complaints")) || [];
    setList(saved);
  }, []);

  // ADD COMPLAINT
  const handleSubmit = (e) => {
    e.preventDefault();

    const newComplaint = {
      id: Date.now(),
      text,
      role,
      date: new Date().toLocaleDateString(),
    };

    const updated = [...list, newComplaint];

    setList(updated);
    localStorage.setItem("complaints", JSON.stringify(updated));

    setText("");
  };

  return (
    <div className="complaints-page">

      <h1>Submit Complaint</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit}>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>

        <textarea
          placeholder="Write your complaint..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />

        <button type="submit">
          Submit
        </button>

      </form>

    </div>
  );
}

export default Complaints;