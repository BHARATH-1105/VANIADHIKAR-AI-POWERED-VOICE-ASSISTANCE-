import { useNavigate, useLocation } from "react-router-dom";
import { FaHome, FaFileAlt, FaBell, FaUser } from "react-icons/fa";

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const active = (path) =>
    location.pathname === path ? { color: "#2563eb" } : { color: "#555" };

  return (
    <div style={{
      position: "fixed",
      bottom: 0,
      width: "100%",
      background: "rgba(255,255,255,0.9)",
      backdropFilter: "blur(10px)",
      display: "flex",
      justifyContent: "space-around",
      padding: "10px 0",
      boxShadow: "0 -4px 20px rgba(0,0,0,0.1)"
    }}>
      <div style={active("/")} onClick={() => navigate("/")}>
        <FaHome size={20} />
      </div>

      <div style={active("/results")} onClick={() => navigate("/results")}>
        <FaFileAlt size={20} />
      </div>

      <div style={active("/notifications")} onClick={() => navigate("/notifications")}>
        <FaBell size={20} />
      </div>

      <div style={active("/profile")} onClick={() => navigate("/profile")}>
        <FaUser size={20} />
      </div>
    </div>
  );
}