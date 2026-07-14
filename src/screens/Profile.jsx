import "../styles.css";
import BottomNav from "../components/BottomNav";

export default function Profile() {
  return (
    <>
      <div className="container fade-in">
        <h2>Profile</h2>

        <div className="card">🌐 Language: Tamil / English</div>
        <div className="card">🎤 Voice Settings</div>
        <div className="card">📂 Saved Applications</div>
        <div className="card">❓ Help Center</div>
        <div className="card">ℹ About</div>
      </div>

      <BottomNav />
    </>
  );
}