import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./screens/Login";
import Home from "./screens/Home";
import Voice from "./screens/Voice";
import Results from "./screens/Results";
import Eligibility from "./screens/Eligibility";
import DocumentsInfo from "./screens/DocumentsInfo";
import Documents from "./screens/Documents";
import Formfill from "./screens/Formfill";
import Review from "./screens/Review";
import Success from "./screens/Success";
import Notifications from "./screens/Notifications";
import Profile from "./screens/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>

  {/* 🔐 Login First */}
      <Route path="/" element={<Login />} />

  {/* 🏠 Main App Entry */}
      <Route path="/home" element={<Home />} />

  {/* 🎤 Voice Interaction */}
      <Route path="/voice" element={<Voice />} />

  {/* 📊 AI Results */}
      <Route path="/results" element={<Results />} />

  {/* ✅ Eligibility Check */}
      <Route path="/eligibility" element={<Eligibility />} />

  {/* 📄 Required Documents Info */}
      <Route path="/documents-info" element={<DocumentsInfo />} />

  {/* 📤 Upload Documents */}
      <Route path="/documents" element={<Documents />} />

  {/* 🤖 AI Form Fill */}
      <Route path="/form" element={<Formfill />} />

  {/* 🔍 Review */}
      <Route path="/review" element={<Review />} />

  {/* 🎉 Success */}
      <Route path="/success" element={<Success />} />

  {/* 🔔 Notifications */}
      <Route path="/notifications" element={<Notifications />} />

  {/* 👤 Profile */}
      <Route path="/profile" element={<Profile />} />

</Routes>
    </BrowserRouter>
  );
}

export default App;