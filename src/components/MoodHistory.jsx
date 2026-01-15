import { useEffect, useState } from "react";
import { fetchMoodHistory } from "../api/moodApi";

const moodColor = {
  happy: "bg-green-100 text-green-700",
  sad: "bg-blue-100 text-blue-700",
  angry: "bg-red-100 text-red-700",
};

export default function MoodHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchMoodHistory()
      .then((data) => setHistory(Array.isArray(data) ? data : []))
      .catch(() => setHistory([]));
  }, []);

  return (
    <div className="p-4 bg-white shadow rounded-xl">
      <h2 className="flex items-center gap-2 mb-3 font-bold">
        📜 Mood History
      </h2>

      <div className="space-y-2 overflow-y-auto max-h-64">
        {history.length === 0 && (
          <p className="text-sm text-gray-500">No mood data yet</p>
        )}

        {history.map((item, i) => (
          <div
            key={i}
            className="flex items-center justify-between p-2 text-sm border rounded"
          >
            <span
              className={`px-2 py-0.5 rounded text-xs font-semibold ${
                moodColor[item.mood] || "bg-gray-100"
              }`}
            >
              {item.mood.toUpperCase()}
            </span>
            <span className="text-gray-500">{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
