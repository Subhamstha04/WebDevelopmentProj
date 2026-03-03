import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Auth.css";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const loginUser = () => {
    axios.post("http://localhost:3001/login", {
      username,
      password
    }).then(() => {
      navigate("/home");
    });
  };

  return (
  <div className="authContainer">
    <div className="authBox">

      <h2>Login Mukhyakitab</h2>

      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={loginUser}>Login</button>

      <p>
        Don't have account? <Link to="/register">Register</Link>
      </p>

    </div>
  </div>
);
}

export default Login;