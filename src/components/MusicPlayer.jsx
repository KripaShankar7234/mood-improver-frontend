// src/components/MusicPlayer.jsx
import { useEffect, useRef, useState } from "react";

export default function MusicPlayer({ songs }) {
  const audioRef = useRef(null);
  const analyserRef = useRef(null);
  const ctxRef = useRef(null);

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [bars, setBars] = useState(Array(12).fill(5));

  const currentSong = songs[index];

  // 🎵 Play when song changes
  useEffect(() => {
    if (audioRef.current && playing) {
      audioRef.current.load();
      audioRef.current.play();
    }
  }, [index]);

  // 🎶 Audio Visualizer (ONE TIME)
  useEffect(() => {
    if (!audioRef.current) return;

    ctxRef.current = new AudioContext();
    const source = ctxRef.current.createMediaElementSource(audioRef.current);
    const analyser = ctxRef.current.createAnalyser();
    analyser.fftSize = 64;

    source.connect(analyser);
    analyser.connect(ctxRef.current.destination);
    analyserRef.current = analyser;

    const data = new Uint8Array(analyser.frequencyBinCount);

    const animate = () => {
      analyser.getByteFrequencyData(data);
      setBars([...data.slice(0, 12)].map(v => Math.max(5, v / 6)));
      requestAnimationFrame(animate);
    };
    animate();
  }, []);

  const togglePlay = async () => {
    if (!audioRef.current) return;
    if (ctxRef.current?.state === "suspended") {
      await ctxRef.current.resume();
    }

    playing ? audioRef.current.pause() : audioRef.current.play();
    setPlaying(!playing);
  };

  const next = () => {
    setIndex(
      shuffle
        ? Math.floor(Math.random() * songs.length)
        : (index + 1) % songs.length
    );
    setPlaying(true);
  };

  return (
    <div className="p-4 bg-white shadow rounded-xl">

      <p className="mb-1 text-sm font-semibold">
        🎵 {currentSong.title}
      </p>

      <audio
        ref={audioRef}
        src={currentSong.file}
        onEnded={() => (repeat ? audioRef.current.play() : next())}
        volume={volume}
      />

      {/* 🎶 Visualizer */}
      <div className="flex items-end h-16 gap-1 my-2">
        {bars.map((h, i) => (
          <div
            key={i}
            className="w-2 bg-indigo-500 rounded"
            style={{ height: `${h}px` }}
          />
        ))}
      </div>

      {/* 🎛 Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={togglePlay} className="px-3 py-1 text-white bg-green-500 rounded">
          {playing ? "Pause" : "Play"}
        </button>

        <button onClick={next} className="px-3 py-1 bg-gray-300 rounded">
          Next
        </button>

        <button
          onClick={() => setShuffle(!shuffle)}
          className={`px-3 py-1 rounded ${shuffle ? "bg-blue-500 text-white" : "bg-gray-200"}`}
        >
          Shuffle
        </button>

        <button
          onClick={() => setRepeat(!repeat)}
          className={`px-3 py-1 rounded ${repeat ? "bg-purple-500 text-white" : "bg-gray-200"}`}
        >
          Repeat
        </button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={(e) => {
            setVolume(e.target.value);
            audioRef.current.volume = e.target.value;
          }}
        />
      </div>
    </div>
  );
}
