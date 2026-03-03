import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Auth.css";

function Register() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const registerUser = () => {
    axios.post("http://localhost:3001/register", {
      username,
      password
    }).then(() => {
      alert("Registration successful");
      navigate("/");
    });
  };

  return (
    <div className="authContainer">
      <div className="authBox">

        <h2>Register Mukhyakitab</h2>

        <input
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={registerUser}>Register</button>

        <p>
          Already have account? <Link to="/">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;