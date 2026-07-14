import "../styles.css";
import BottomNav from "../components/BottomNav";

export default function Notifications() {
  return (
    <>
      <div className="container fade-in">
        <h2>Notifications</h2>

        <div className="card">📅 Exam deadline approaching</div>
        <div className="card">🎓 Scholarship last date soon</div>
        <div className="card">✅ Application submitted</div>
      </div>

      <BottomNav />
    </>
  );
}