import { useNavigate } from "react-router-dom";
import "../styles.css";
import BottomNav from "../components/BottomNav";
import { FaGraduationCap, FaUserAlt } from "react-icons/fa";
import Header from "../components/Header";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
    <Header title="Vani-Adhikaar" />
    <div className="container fade-in">
      <h2>Vani-Adhikaar</h2>
      <p>Hello! How can I help you today?</p>
      

      <div className="mic" onClick={() => navigate("/voice")}>
        🎤
      </div>

      <div className="card" onClick={() => navigate("/results")}>
  <FaGraduationCap /> Find Exams & Scholarships
</div>

<div className="card" onClick={() => navigate("/results")}>
  <FaUserAlt /> Find Welfare Schemes
</div>
    </div>
    <BottomNav />
    </>
  );
}