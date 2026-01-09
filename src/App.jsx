import { useState } from "react";
import "./App.css";

const REQUIRED_FIELDS = [
  { key: "jobType", question: "What type of job is this?" },
  { key: "location", question: "Where is the job located?" },
  { key: "timeline", question: "When does the work need to be completed?" },
  { key: "access", question: "Are there any access restrictions or constraints?" },
];

export default function App() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi, please tell me about the job you visited. You can explain it naturally.",
    },
  ]);
  const [input, setInput] = useState("");
  const [collected, setCollected] = useState({});
  const [completed, setCompleted] = useState(false);

  const addMessage = (role, text) =>
    setMessages((prev) => [...prev, { role, text }]);

  const handleSend = () => {
    if (!input.trim()) return;

    addMessage("user", input);

    let updated = { ...collected };

    if (input.toLowerCase().includes("repair")) updated.jobType = input;
    if (input.toLowerCase().includes("site")) updated.location = input;
    if (input.toLowerCase().includes("week")) updated.timeline = input;
    if (input.toLowerCase().includes("access")) updated.access = input;

    setCollected(updated);
    setInput("");

    const missing = REQUIRED_FIELDS.find((f) => !updated[f.key]);

    setTimeout(() => {
      if (missing) {
        addMessage("assistant", missing.question);
      } else {
        addMessage(
          "assistant",
          "Thanks. I have enough information to prepare a handover."
        );
        setCompleted(true);
      }
    }, 600);
  };

  return (
    <div className="container">
      <h2>Smart Handover Assistant (Demo)</h2>
      <p className="subtitle">
        Frontend-only behavior demo – no backend or real AI connected
      </p>

      <div className="chat">
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            {m.text}
          </div>
        ))}
      </div>

      {!completed && (
        <div className="input-row">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe the job..."
          />
          <button onClick={handleSend}>Send</button>
        </div>
      )}

      {completed && (
        <div className="handover">
          <h3>📄 Generated Internal Handover</h3>
          <pre>
{`Job Type:
${collected.jobType}

Location:
${collected.location}

Timeline:
${collected.timeline}

Access / Constraints:
${collected.access}

Notes:
Captured via conversational handover assistant.
`}
          </pre>
        </div>
      )}
    </div>
  );
}
