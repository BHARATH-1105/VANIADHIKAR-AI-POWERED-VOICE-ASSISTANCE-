import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";

export default function Voice() {
  const navigate = useNavigate();

  const [text, setText] = useState("");
  const [aiText, setAiText] = useState("");

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";

    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setText(transcript);

      generateAIResponse(transcript);
    };
  };

  // 🤖 AI Typing Effect
  const generateAIResponse = (input) => {
    let response =
      "Based on your details, I found some opportunities for you.";

    let i = 0;
    setAiText("");

    const interval = setInterval(() => {
      setAiText((prev) => prev + response[i]);
      i++;

      if (i >= response.length) {
        clearInterval(interval);
        speak(response); // 🔊 voice output
      }
    }, 30);
  };

  // 🔊 Text to Speech
  const speak = (message) => {
    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = "en-IN";
    window.speechSynthesis.speak(speech);
  };

  return (
    <div className="container fade-in">
      <h3>Speak Now</h3>

      <div className="mic" onClick={startListening}>
        🎤
      </div>

      <div className="chat-user">
      <b>You:</b> {text || "Tap mic and speak..."}
      </div>

      <div className="chat-ai">
      <b>AI:</b> {aiText || "Listening..."}
      </div>

      <button
        className="button"
        onClick={() => navigate("/results", { state: { userText: text } })}
      >
        Continue
      </button>
    </div>
  );
}