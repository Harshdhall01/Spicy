"use client";
import { useEffect, useRef, useState } from "react";
import { DEMO_SCRIPT, DEMO_TITLE } from "@/lib/demoScript";

export default function DemoPlayer({ onClose }: { onClose: () => void }) {
  const [current, setCurrent] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const stopped = useRef(false);

  const playFrom = (i: number) => {
    if (stopped.current || i >= DEMO_SCRIPT.length) {
      setPlaying(false);
      return;
    }
    setCurrent(i);
    const a = new Audio(`/demo/${DEMO_SCRIPT[i].id}.mp3`);
    audioRef.current = a;
    a.onended = () => setTimeout(() => playFrom(i + 1), 350);
    a.onerror = () => playFrom(i + 1);
    a.play().catch(() => setPlaying(false));
  };

  const start = () => {
    stopped.current = false;
    setPlaying(true);
    playFrom(0);
  };

  const stop = () => {
    stopped.current = true;
    audioRef.current?.pause();
    setPlaying(false);
  };

  useEffect(() => () => { stopped.current = true; audioRef.current?.pause(); }, []);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold">📞 Demo call: {DEMO_TITLE}</h3>
          <button onClick={() => { stop(); onClose(); }}>✕</button>
        </div>

        <div className="mb-4 max-h-80 space-y-2 overflow-y-auto">
          {DEMO_SCRIPT.map((l, i) => (
            <div key={l.id} className={`flex ${l.speaker === "agent" ? "justify-start" : "justify-end"}`}>
              <div className={`max-w-[80%] rounded-xl px-3 py-2 text-sm transition
                ${l.speaker === "agent" ? "bg-orange-100" : "bg-gray-100"}
                ${i === current ? "ring-2 ring-orange-500" : i > current ? "opacity-40" : ""}`}>
                <div className="text-[10px] uppercase text-gray-500">
                  {l.speaker === "agent" ? "Dharma Dhaba (AI)" : "Customer"}
                </div>
                {l.text}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={playing ? stop : start}
          className="w-full rounded-xl bg-orange-500 py-2 font-medium text-white"
        >
          {playing ? "Stop" : current >= 0 ? "Replay demo" : "Start demo call"}
        </button>
      </div>
    </div>
  );
}