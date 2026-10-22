"use client";
import { useEffect, useMemo } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const randomFrom = (seed) => { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };

function Glitter() {
  const pieces = useMemo(() => {
    const random = randomFrom(18);
    return Array.from({ length: 46 }, (_, i) => ({
      x: 3 + random() * 94,
      y: random() * 90,
      size: 2 + random() * 5,
      delay: random() * 6,
      color: i % 4 === 0 ? "#f2c46d" : i % 3 === 0 ? "#fff0b8" : "#d4a0a0",
    }));
  }, []);
  return <div className="absolute inset-0">{pieces.map((piece, i) => (
    <span key={i} className="twinkle absolute block rotate-45" style={{
      left: `${piece.x}%`, top: `${piece.y}%`, width: piece.size, height: piece.size,
      animationDelay: `${piece.delay}s`, background: piece.color,
      boxShadow: `0 0 ${piece.size * 4}px ${piece.color}`,
    }} />
  ))}</div>;
}

function StringLights() {
  const bulbs = Array.from({ length: 30 }, (_, i) => ({ x: 3 + i * 3.25, delay: `${-(i % 9) * .35}s` }));
  return (
    <div className="absolute left-[-2%] right-[-2%] top-[8%] h-20">
      <svg viewBox="0 0 1200 150" preserveAspectRatio="none" className="h-full w-full">
        <path d="M0 35Q300 145 600 35T1200 35" fill="none" stroke="#8f1748" strokeOpacity=".7" strokeWidth="5" />
        {bulbs.map((bulb, i) => {
          const t = i / 29;
          const x = t * 1200;
          const y = (1 - t) * (1 - t) * 35 + 2 * t * (1 - t) * 145 + t * t * 35;
          return <g key={i} className="twinkle" style={{ animationDelay: bulb.delay }}>
            <path d={`M${x} ${y - 2}v14`} stroke="#d4a0a0" strokeWidth="3" />
            <circle cx={x} cy={y + 21} r="11" fill={i % 3 === 0 ? "#fff0b8" : "#f2c46d"} />
            <circle cx={x} cy={y + 21} r="25" fill="#f2c46d" opacity=".18" />
          </g>;
        })}
      </svg>
    </div>
  );
}

function Balloons() {
  const colors = ["#8c6826", "#b87333", "#f2c46d", "#fff0b8", "#d4a0a0", "#6e142e"];
  return <div className="absolute inset-0">
    {colors.slice(1, 5).map((color, i) => <div key={i} className="bob absolute opacity-70" style={{
      left: `${i < 2 ? 9 + i * 7 : 78 + (i - 2) * 7}%`,
      top: `${37 + (i % 2) * 13}%`,
      animationDelay: `${-i * 1.3}s`, animationDuration: `${6 + (i % 3)}s`,
    }}>
      <svg width="72" height="170" viewBox="0 0 72 170">
        <defs><radialGradient id={`party-balloon-${i}`} cx=".28" cy=".2"><stop stopColor="#fffdfd" stopOpacity=".95" /><stop offset=".24" stopColor={color} /><stop offset="1" stopColor={color} stopOpacity=".62" /></radialGradient></defs>
        <ellipse cx="36" cy="47" rx="29" ry="39" fill={`url(#party-balloon-${i})`} stroke="#fffdfd" strokeOpacity=".38" strokeWidth="2" />
        <path d="M32 86l4 8 4-8M36 94C23 117 49 133 36 168" fill="none" stroke={color} strokeOpacity=".7" strokeWidth="2" />
      </svg>
    </div>)}
  </div>;
}

function HangingLamps() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[42%]">
      {[18, 82].map((left, i) => <div key={i} className="absolute top-0" style={{ left: `${left}%` }}>
        <div className="mx-auto h-24 w-px bg-[#d4a0a0]" />
        <div className="relative h-20 w-16 -translate-x-1/2 rounded-b-[50%] border-2 border-[#f2c46d] bg-gradient-to-b from-[#b87333] to-[#3b1028] shadow-[0_0_35px_rgba(242,196,109,.58)]">
          <span className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff0b8] shadow-[0_0_26px_10px_rgba(242,196,109,.85)]" />
        </div>
      </div>)}
    </div>
  );
}

function Confetti() {
  const items = useMemo(() => {
    const random = randomFrom(44);
    return Array.from({ length: 20 }, (_, i) => ({ x: 5 + random() * 90, y: -10 - random() * 30, rotate: random() * 180, color: i % 2 ? "#f2c46d" : "#d4a0a0" }));
  }, []);
  return <div className="absolute inset-0 overflow-hidden">{items.map((item, i) => <span key={i} className="petal" style={{
    left: `${item.x}%`, width: 7, height: 13, background: item.color, opacity: .65,
    animationDuration: `${12 + (i % 5) * 2}s`, animationDelay: `${-i * .7}s`, transform: `rotate(${item.rotate}deg)`,
  }} />)}</div>;
}

function FloralClusters() {
  const flowers = [
    [6, 73, .56], [17, 84, .38], [27, 65, .3], [83, 67, .36], [94, 81, .58], [75, 87, .32],
    [4, 43, .25], [96, 46, .28], [31, 30, .22], [69, 31, .24],
  ];
  return <div className="absolute inset-0">{flowers.map(([x, y, scale], i) => <div key={i} className="absolute" style={{ left: `${x}%`, top: `${y}%`, transform: `translate(-50%, -50%) scale(${scale})`, filter: "drop-shadow(0 8px 12px rgba(0,0,0,.28))", opacity: .82 }}>
    <svg width="140" height="140" viewBox="0 0 140 140">
      <defs>
        <radialGradient id={`flower-${i}`} cx=".34" cy=".22"><stop stopColor="#f8e4a9" /><stop offset=".2" stopColor="#d78a9e" /><stop offset=".6" stopColor="#8f1748" /><stop offset="1" stopColor="#3d0b24" /></radialGradient>
        <radialGradient id={`flower-inner-${i}`} cx=".3" cy=".2"><stop stopColor="#fff0b8" /><stop offset=".35" stopColor="#d4a0a0" /><stop offset="1" stopColor="#6e142e" /></radialGradient>
      </defs>
      <g transform="translate(70 70)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => <ellipse key={angle} cx="0" cy="-30" rx="17" ry="35" fill={`url(#flower-${i})`} opacity=".76" transform={`rotate(${angle})`} />)}
        {[22, 67, 112, 157, 202, 247, 292, 337].map((angle) => <ellipse key={angle} cx="0" cy="-17" rx="13" ry="24" fill={`url(#flower-inner-${i})`} opacity=".92" transform={`rotate(${angle})`} />)}
        <circle r="12" fill="#b87333" /><circle cx="-3" cy="-3" r="5" fill="#fff0b8" opacity=".9" />
      </g>
    </svg>
  </div>)}</div>;
}

export default function Scenery({ scene }) {
  const raw = useMotionValue(0);
  const cam = useSpring(raw, { stiffness: 28, damping: 18 });
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 40, damping: 20 });
  const sy = useSpring(py, { stiffness: 40, damping: 20 });
  useEffect(() => { raw.set(scene); }, [scene, raw]);
  useEffect(() => {
    const move = (event) => { px.set((event.clientX / window.innerWidth - .5) * -4); py.set((event.clientY / window.innerHeight - .5) * -2); };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [px, py]);
  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 overflow-hidden bg-[#090705]">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#080706_0%,#1b100c_43%,#2d160f_74%,#080605_100%)]" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 44%, rgba(242,196,109,.28), transparent 34%), radial-gradient(ellipse at 50% 100%, rgba(143,23,72,.2), transparent 52%)" }} />
      <motion.div className="absolute inset-0" style={{ x: sx, y: sy }}>
        <motion.div className="absolute inset-0" style={{ x: useTransform(cam, [0, 9], ["0vw", "-1vw"]) }}>
          <StringLights />
          <HangingLamps />
          <Glitter />
          <Confetti />
        </motion.div>
        <motion.div className="absolute inset-0" style={{ x: useTransform(cam, [0, 9], ["0vw", "-2vw"]) }}>
          <FloralClusters />
        </motion.div>
        <Balloons />
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 h-[25%] bg-gradient-to-t from-[#050403]/85 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,.42)_100%)]" />
    </div>
  );
}
