import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

export default function App() {
  const [externalMood, setExternalMood] = useState("");

  return (
    <>
      <Navbar onMood={setExternalMood} />
<Home externalMood={externalMood} />

    </>
  );
}
