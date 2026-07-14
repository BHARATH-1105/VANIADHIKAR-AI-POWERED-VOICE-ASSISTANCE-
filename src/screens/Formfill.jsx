import { useNavigate } from "react-router-dom";
import "../styles.css";
import BottomNav from "../components/BottomNav";

export default function Formfill() {
  const navigate = useNavigate();

  return (
    <>
    <div className="container fade-in">
      <h2>AI Filled Form</h2>
      

      <div className="card">
        <label>Name</label><br />
        <input defaultValue="Bharath R" style={{ width: "100%", padding: 10 }} /><br /><br />

        <label>Income</label><br />
        <input defaultValue="₹1,00,000" style={{ width: "100%", padding: 10 }} /><br /><br />

        <label>Education</label><br />
        <input defaultValue="12th Pass" style={{ width: "100%", padding: 10 }} />
      </div>

      <button className="button" onClick={() => navigate("/review")}>
        Review Application
      </button>
    </div>
    <BottomNav />
    </>
  );
}