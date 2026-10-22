"use client";
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { musicSrc } from "@/lib/content";
const Music = forwardRef(function Music(_, ref) {
  const a = useRef(null);
  const [status, setStatus] = useState("idle");
  const [vol, setVol] = useState(1);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const play = async () => {
    const el = a.current; if (!el) return;
    el.volume = vol;
    try {
      el.volume = 0;
      await el.play();
      const start = performance.now(), target = vol;
      const fade = (now) => {
        const next = Math.min(target, ((now - start) / 900) * target);
        if (a.current) a.current.volume = next;
        if (next < target && a.current) requestAnimationFrame(fade);
      };
      requestAnimationFrame(fade);
      setStatus("playing");
    }
    catch (e) { setStatus(e && e.name === "NotAllowedError" ? "blocked" : "missing"); }
  };
  const pause = () => { a.current?.pause(); setStatus("paused"); };
  useEffect(() => {
    const el = a.current;
    if (!el) return undefined;
    const update = () => setProgress(el.currentTime);
    el.addEventListener("timeupdate", update);
    return () => el.removeEventListener("timeupdate", update);
  }, []);
  useImperativeHandle(ref, () => ({ play }));
  const msg = { idle: "Use your device volume buttons", playing: "Use your device volume buttons", paused: "Music is paused", blocked: "Tap play to start the music", missing: "Music file not added yet (public/audio/birthday.mp3)" }[status];
  return (
    <div className="fixed right-3 top-3 z-40 flex max-w-[calc(100vw-1.5rem)] flex-wrap items-center gap-2 rounded-2xl glass px-3 py-2" role="group" aria-label="Music controls">
      <audio ref={a} src={musicSrc} loop preload="metadata" onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)} onError={() => setStatus("missing")} />
      <button type="button" onClick={status === "playing" ? pause : play} aria-label={status === "playing" ? "Pause music" : "Play music"} className="grid h-11 w-11 place-items-center rounded-full bg-gold text-ink">
        {status === "playing" ? <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12" /><rect x="9.5" y="2" width="3.5" height="12" /></svg> : <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z" /></svg>}
      </button>
      <button type="button" onClick={() => { const next = !muted; setMuted(next); if (a.current) a.current.muted = next; }} className="grid h-9 w-9 place-items-center rounded-full border border-gold/30 text-gold" aria-label={muted ? "Unmute music" : "Mute music"}>{muted ? "×" : "♪"}</button>
      <label className="flex items-center gap-2 font-sans text-xs text-mist"><span className="sr-only">Volume</span>
        <input type="range" min="0" max="1" step="0.05" value={vol} onChange={(e) => { const v = +e.target.value; setVol(v); if (a.current) a.current.volume = v; }} className="w-16 sm:w-24" aria-label="Volume" /></label>
      <label className="flex w-full items-center gap-2 px-1 sm:w-auto"><span className="sr-only">Track progress</span><input type="range" min="0" max={duration || 0} step="0.1" value={Math.min(progress, duration || 0)} onChange={(e) => { const next = +e.target.value; setProgress(next); if (a.current) a.current.currentTime = next; }} className="w-full accent-[#f2c46d] sm:w-28" aria-label="Track progress" /></label>
      <span role="status" className="hidden max-w-[16rem] font-sans text-xs text-mist sm:inline">{msg}</span>
    </div>
  );
});
export default Music;
