import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";

export default function Login() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");

  const handleLogin = () => {
    if (!name || !email || !gender) {
      alert("Please fill all details");
      return;
    }

    // store user data (for later use)
    localStorage.setItem(
      "user",
      JSON.stringify({ name, email, gender })
    );

    navigate("/home");
  };

  return (
    <div className="container fade-in" style={{ textAlign: "center" }}>
      <h2>Welcome to Vani-Adhikaar</h2>

      <div className="card">
        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: 10 }}
        />
        <br /><br />

        <input
          placeholder="Email ID"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: 10 }}
        />
        <br /><br />

        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          style={{ width: "100%", padding: 10 }}
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
      </div>

      <button className="button" onClick={handleLogin}>
        Continue
      </button>
    </div>
  );
}