import MusicPlayer from "./MusicPlayer";

const MUSIC = {
  happy: ["happy1.mp3", "happy2.mp3"],
  sad: ["sad1.mp3"],
  angry: ["angry1.mp3"],
  motivational: ["motivation1.mp3"],
};

export default function MusicModal({ mood, onClose }) {
  const songs = MUSIC[mood.toLowerCase()] || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="p-4 bg-white shadow w-96 rounded-xl">
        <div className="flex justify-between mb-2">
          <h3 className="font-bold">🎧 {mood} Playlist</h3>
          <button onClick={onClose}>❌</button>
        </div>

        <MusicPlayer mood={mood} songs={songs} />
      </div>
    </div>
  );
}
