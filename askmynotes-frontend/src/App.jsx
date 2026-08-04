import { useState } from "react";
import "./App.css";

function App() {
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState("Backend not connected");

async function checkBackend() {
  try {
    const response = await fetch(
      "https://askmynotes-backend-c62s.onrender.com/api/health"
    );

    const data = await response.json();

    setStatus(data.message);
  } catch (error) {
    setStatus("Backend not connected");
  }
}

  return (
    <div className="app">
      <div className="card">
        <h1>AskMyNotes</h1>
        <p>Ask a question from your notes</p>

        <input
          type="text"
          placeholder="Type your question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <button onClick={checkBackend}>
          Answer
        </button>

        <div className="status">
          {status}
        </div>
      </div>
    </div>
  );
}

export default App;