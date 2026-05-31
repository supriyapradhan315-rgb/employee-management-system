import { useState } from "react";
import "./login.css";

export default function Login({ onLogin }) {
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (password === "admin123") {
      onLogin(true);
    } else {
      alert("Wrong password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>🔐 Admin Login</h1>
        <p>Employee Management System</p>

        <input
          type="password"
          placeholder="Enter Admin Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}