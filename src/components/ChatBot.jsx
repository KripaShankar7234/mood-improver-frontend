import { useEffect, useRef, useState } from "react";
import axios from "axios";

export default function ChatBot({ currentMood }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "👋 Hi! How are you feeling today?" }
  ]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  // auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userText = input;
    const lower = userText.toLowerCase();

    setMessages((prev) => [...prev, { from: "user", text: userText }]);
    setInput("");

    // 🎵 MUSIC COMMAND HANDLING (NO BACKEND)
    if (lower.includes("play")) {
      let mood = null;
      if (lower.includes("happy")) mood = "happy";
      else if (lower.includes("sad")) mood = "sad";
      else if (lower.includes("angry")) mood = "angry";
      else if (lower.includes("motivation")) mood = "motivational";

      if (mood) {
        document.dispatchEvent(
          new CustomEvent("PLAY_MUSIC", { detail: mood })
        );

        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text: `🎶 Opening ${mood} playlist for you.`
          }
        ]);
        return;
      }
    }

    // 🤖 AI BACKEND CALL
    setLoading(true);
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/chat",
        { message: userText, mood: currentMood },
        { timeout: 10000 }
      );

      setMessages((prev) => [
        ...prev,
        { from: "bot", text: res.data.reply }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: "🤖 Tell me more about how you're feeling."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 bg-white shadow rounded-xl">
      <h2 className="mb-2 font-bold">🤖 AI Mood Chatbot</h2>

      <div className="p-2 mb-3 space-y-1 overflow-y-auto text-sm border rounded h-52">
        {messages.map((m, i) => (
          <div key={i} className={m.from === "user" ? "text-right" : ""}>
            <span
              className={`inline-block p-2 rounded max-w-[85%] ${
                m.from === "user"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {m.text}
            </span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-2">
        <input
          className="flex-1 p-2 border rounded"
          value={input}
          disabled={loading}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type: play happy song 🎵"
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="px-4 text-white bg-blue-500 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
