import { useState } from "react";
import { setStudentProfile } from "../../utils/StudentProfile";

function StudentProfile() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const save = () => {
    setStudentProfile(form);
    alert("Profile saved");
  };

  return (
    <div style={{ padding: 20, color: "white" }}>

      <h2>Student Profile</h2>

      <input name="name" onChange={handleChange} placeholder="Name" />
      <input name="email" onChange={handleChange} placeholder="Email" />
      <input name="phone" onChange={handleChange} placeholder="Phone" />
      <input name="address" onChange={handleChange} placeholder="Address" />

      <button onClick={save}>
        Save
      </button>

    </div>
  );
}

export default StudentProfile;