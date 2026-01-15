import { useEffect, useState } from "react";
import { fetchMood } from "../api/moodApi";

import MoodHistory from "../components/MoodHistory";
import ChatBot from "../components/ChatBot";
import MusicPlaylist from "../components/MusicPlaylist";

export default function Home({ externalMood }) {
  const [currentMood, setCurrentMood] = useState("");
  const [historyKey, setHistoryKey] = useState(0);

  // Navbar mood click
  useEffect(() => {
    if (!externalMood) return;

    setCurrentMood(externalMood);

    fetchMood(externalMood)
      .then(() => setHistoryKey((k) => k + 1))
      .catch(console.error);
  }, [externalMood]);

  // 🎧 ChatBot → Music command listener
  useEffect(() => {
    const handler = (e) => setCurrentMood(e.detail);
    document.addEventListener("PLAY_MUSIC", handler);
    return () => document.removeEventListener("PLAY_MUSIC", handler);
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-r from-purple-100 to-blue-100">

      {currentMood && (
        <p className="mb-4 text-sm text-gray-700">
          Current Mood: <strong className="uppercase">{currentMood}</strong>
        </p>
      )}

      <div className="grid gap-4 lg:grid-cols-3">

        {/* LEFT: MUSIC */}
        <div className="lg:col-span-2">
          <MusicPlaylist mood={currentMood} />
        </div>

        {/* RIGHT: HISTORY + CHAT */}
        <div className="space-y-4">
          <ChatBot currentMood={currentMood} />

          <MoodHistory key={historyKey} />
        </div>

      </div>
    </div>
  );
}

