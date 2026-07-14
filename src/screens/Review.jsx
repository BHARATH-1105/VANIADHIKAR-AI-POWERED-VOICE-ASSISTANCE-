import { useNavigate } from "react-router-dom";
import "../styles.css";
import BottomNav from "../components/BottomNav";

export default function Review() {
  const navigate = useNavigate();

  return (
    <>
    <div className="container fade-in">
      <h2>Review Application</h2>
      

      <div className="card">
        <p><b>Name:</b> Bharath R</p>
        <p><b>Income:</b> ₹1,00,000</p>
        <p><b>Education:</b> 12th Pass</p>
      </div>

      <button className="button" onClick={() => navigate("/success")}>
        Submit Application
      </button>
    </div>
    <BottomNav />
    </>
  );
}