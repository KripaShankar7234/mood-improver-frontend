// src/components/MusicPlaylist.jsx
import { musicData } from "../data/musicData";
import MusicPlayer from "./MusicPlayer";

export default function MusicPlaylist({ mood }) {
  if (!mood || !musicData[mood]) {
    return (
      <div className="p-4 bg-white rounded shadow">
        🎧 Select a mood to play music
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-2 font-bold">🎶 Music for {mood}</h2>
      <MusicPlayer songs={musicData[mood]} />
    </div>
  );
}
