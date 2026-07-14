import { useLocation, useNavigate } from "react-router-dom";
import "../styles.css";
import BottomNav from "../components/BottomNav";

export default function Results() {
  const navigate = useNavigate();
  const location = useLocation();

  const userText = location.state?.userText || "";
  const user = JSON.parse(localStorage.getItem("user"));

  let suggestions = [];

  const lowerText = userText.toLowerCase() || "";

  // 🎓 Students (12th)
  if (lowerText.includes("12")) {
    suggestions = [
      "SSC CHSL",
      "Railway NTPC",
      "NDA",
      "National Scholarship"
    ];
  }

  // 👴 Senior citizens
  else if (lowerText.includes("senior") || lowerText.includes("old")) {
    suggestions = [
      "Old Age Pension",
      "Healthcare Scheme",
      "Widow Pension"
    ];
  }

  // 👩 Gender-based personalization
  else if (user?.gender === "Female") {
    suggestions = [
      "Women Empowerment Scheme",
      "Free Skill Training Program",
      "Women Scholarship"
    ];
  }

  // 🔁 Default
  else {
    suggestions = [
      "General Government Jobs",
      "Scholarship Programs"
    ];
  }

  return (
    <>
      <div className="container fade-in">
        <h2>Opportunities</h2>

        <div className="card">
          <b>Hello {user?.name || "User"} 👋</b><br />
          Based on your profile and input, here are your opportunities
        </div>

        {/* Show user input */}
        <div className="card">
          <b>You said:</b> {userText || "No input detected"}
        </div>

        {suggestions.map((item, index) => (
          <div key={index} className="card">
            <h4>{item}</h4>
            <p>Eligible opportunity based on your input</p>

            <button
              className="button"
              onClick={() => navigate("/eligibility")}
            >
              Apply
            </button>
          </div>
        ))}
      </div>

      <BottomNav />
    </>
  );
}