import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";
import BottomNav from "../components/BottomNav";

export default function Eligibility() {
  const navigate = useNavigate();

  const [age, setAge] = useState("");
  const [income, setIncome] = useState("");
  const [education, setEducation] = useState("");

  const checkEligibility = () => {
  if (!age || !income || !education) {
    alert("Fill all fields");
    return;
  }

  if (age >= 18 && income <= 200000) {
    alert("✅ You are eligible");

    // 👉 THIS LINE IS IMPORTANT
    navigate("/documents-info");

  } else {
    alert("❌ Not eligible");
  }
};

  return (
    <>
      <div className="container fade-in">
        <h2>Eligibility Check</h2>

        <div className="card">
          <input placeholder="Age" onChange={(e) => setAge(e.target.value)} /><br /><br />
          <input placeholder="Income" onChange={(e) => setIncome(e.target.value)} /><br /><br />
          <input placeholder="Education" onChange={(e) => setEducation(e.target.value)} />
        </div>

        <button className="button" onClick={checkEligibility}>
          Check Eligibility
        </button>
      </div>

      <BottomNav />
    </>
  );
}