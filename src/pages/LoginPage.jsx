// src/pages/LoginPage.jsx
import { useState } from "react";
import { MdPersonOutline } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import './loginpage.css'

export default function LoginPage() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  function handleLogin() {
    if (name === "abc" && password === "123") {
      setMessage("✅ Login successful!");
      setTimeout(() => {
        navigate("/dashboard/visitors"); // Go to first tab
      }, 1000);
    } else {
      setMessage("❌ Invalid username or password.");
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-div">
        <h1>Hotel Admin Login</h1>
        <MdPersonOutline size={40} color="blue" />
        <p>Sign in to access the visitor dashboard</p>

        <p>Username</p>
        <input onChange={(e) => setName(e.target.value)} type="text" />

        <p>Password</p>
        <input onChange={(e) => setPassword(e.target.value)} type="password" />

        <button onClick={handleLogin} className="login-btn">Sign In</button>

        {message && <p style={{ marginTop: "10px" }}>{message}</p>}
      </div>
    </div>
  );
}
