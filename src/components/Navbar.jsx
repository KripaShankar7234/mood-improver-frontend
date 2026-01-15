export default function Navbar({ onMood }) {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
      <h1 className="text-xl font-bold">🌈 Mood Improver</h1>

      <div className="flex gap-3">
        <button
          onClick={() => onMood("happy")}
          className="px-3 py-1 bg-green-100 rounded hover:bg-green-200"
        >
          😊 Happy
        </button>

        <button
          onClick={() => onMood("sad")}
          className="px-3 py-1 bg-blue-100 rounded hover:bg-blue-200"
        >
          😢 Sad
        </button>

        <button
          onClick={() => onMood("angry")}
          className="px-3 py-1 bg-red-100 rounded hover:bg-red-200"
        >
          😡 Angry
        </button>
      </div>
    </nav>
  );
}
