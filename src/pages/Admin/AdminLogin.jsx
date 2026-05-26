import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../../context/AuthContext";

import "./AdminLogin.css";

function AdminLogin() {

  const { login } = useContext(AuthContext);

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    /* EMPTY VALIDATION */

    if (!email || !password) {

      alert("Please fill all fields");

      return;
    }

    /* LOGIN CHECK */

    if (
      email === "admin@teachora.com" &&
      password === "1234"
    ) {

      login({
        role: "admin",
        email,
      });

      navigate("/admin");

    } else {

      alert("Invalid credentials");
    }
  };

  return (

    <div className="login-page">

      <div className="login-card">

        {/* TITLE */}

        <h1>
          Admin Login
        </h1>

        <p className="subtitle">
          Welcome back to Teachora Admin Panel
        </p>

        {/* DEMO CREDENTIALS */}

        <div className="demo-box">

          <p>
            Email: admin@teachora.com
          </p>

          <p>
            Password: 1234
          </p>

        </div>

        {/* FORM */}

        <form onSubmit={handleLogin}>

          {/* EMAIL */}

          <input
            className="input"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          {/* PASSWORD */}

          <input
            className="input"
            type="password"
            placeholder="Password"
            autoComplete="current-password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          {/* BUTTON */}

          <button
            type="submit"
            className="btn-primary"
          >
            Login to Dashboard
          </button>

        </form>

      </div>

    </div>
  );
}

export default AdminLogin;