import { useNavigate } from "react-router-dom";
import "../styles.css";
import BottomNav from "../components/BottomNav";

export default function Success() {
  const navigate = useNavigate();
  const download = () => {
  const content = "Application Submitted Successfully";
  const blob = new Blob([content], { type: "text/plain" });
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = "application.txt";
  link.click();
};

  return (
    <>
    <div className="container fade-in" style={{ textAlign: "center" }}>
      <h1 style={{ fontSize: 50 }}>✅</h1>
      <h2>Application Submitted Successfully</h2>
      

      <button className="button" onClick={() => navigate("/")}>
        Return Home
      </button>
    </div>
    <BottomNav />
    </>
  );
  <button className="button" onClick={download}>
  Download Application
  </button>
}