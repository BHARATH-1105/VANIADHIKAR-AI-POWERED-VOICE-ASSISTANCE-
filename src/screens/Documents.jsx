import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";
import BottomNav from "../components/BottomNav";

export default function Documents() {
  const navigate = useNavigate();

  const [files, setFiles] = useState({});

  const handleUpload = (e, type) => {
    setFiles({ ...files, [type]: e.target.files[0] });
  };

  return (
    <>
      <div className="container fade-in">
        <h2>Upload Documents</h2>

        <div className="card">
          Aadhaar: <input type="file" onChange={(e) => handleUpload(e, "aadhaar")} /><br /><br />
          Income: <input type="file" onChange={(e) => handleUpload(e, "income")} /><br /><br />
          Community: <input type="file" onChange={(e) => handleUpload(e, "community")} /><br /><br />
          Age Proof: <input type="file" onChange={(e) => handleUpload(e, "age")} />
        </div>

        <button className="button" onClick={() => navigate("/form")}>
          Continue
        </button>
      </div>

      <BottomNav />
    </>
  );
}