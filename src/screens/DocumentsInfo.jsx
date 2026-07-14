import { useNavigate } from "react-router-dom";
import "../styles.css";
import BottomNav from "../components/BottomNav";

export default function DocumentsInfo() {
  const navigate = useNavigate();

  return (
    <>
      <div className="container fade-in">
        <h2>Required Documents</h2>

        <div className="card">Aadhaar Card</div>
        <div className="card">Income Certificate</div>
        <div className="card">Community Certificate</div>
        <div className="card">Age Proof</div>

        <button className="button" onClick={() => navigate("/documents")}>
          Upload Documents
        </button>
      </div>

      <BottomNav />
    </>
  );
}