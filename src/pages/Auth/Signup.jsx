import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Auth.css";

function Signup() {

  const navigate = useNavigate();

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleSignup = (e) => {

    e.preventDefault();

    const user = {
      name,
      email,
    };

    localStorage.setItem(
      "teachoraUser",
      JSON.stringify(user)
    );

    navigate("/login");
  };

  return (

    <div className="auth-page">

      <form className="auth-form" onSubmit={handleSignup}>

        <h1>Create Account</h1>

        <input
          type="text"
          placeholder="Full Name"
          className="input"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="email"
          placeholder="Email"
          className="input"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="input"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button className="btn-primary">
          Signup
        </button>

      </form>

    </div>
  );
}

export default Signup;