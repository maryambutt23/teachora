import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    // ✅ ONLY ADMIN LOGIN
    if (
      email === "admin@teachora.com" &&
      password === "admin123"
    ) {
      localStorage.setItem(
        "teachoraUser",
        JSON.stringify({
          role: "admin",
          email: email,
        })
      );

      navigate("/admin");

    } else {
      alert("❌ Invalid Admin Credentials");
    }
  };

  return (
    <div className="auth-page">

      <form className="auth-form" onSubmit={handleLogin}>

        <h1>Admin Login</h1>

        <input
          type="email"
          placeholder="Admin Email"
          className="input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn-primary">
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;