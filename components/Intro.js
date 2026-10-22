"use client";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
const ease = [0.22, 1, 0.36, 1];
const FLAGS = ["#b87333", "#f2c46d", "#fff0b8", "#fffdfd", "#d4a0a0", "#8f1748"];

function Countdown() {
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      let target = new Date(now.getFullYear(), 11, 30, 0, 0, 0);
      if (target <= now) target = new Date(now.getFullYear() + 1, 11, 30, 0, 0, 0);
      const difference = Math.max(0, target.getTime() - now.getTime());
      setRemaining({
        days: Math.floor(difference / 86400000),
        hours: Math.floor((difference / 3600000) % 24),
        minutes: Math.floor((difference / 60000) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (!remaining) return null;

  const units = [
    ["days", "Days"],
    ["hours", "Hours"],
    ["minutes", "Minutes"],
    ["seconds", "Seconds"],
  ];

  return (
    <div className="mt-7 w-full max-w-xl rounded-2xl border border-gold/30 bg-ink/55 px-3 py-4 shadow-[0_18px_50px_rgba(0,0,0,.28),inset_0_1px_rgba(255,240,184,.12)] backdrop-blur-md sm:px-5" aria-label="Countdown to Hoora's next birthday">
      <p className="label mb-3 text-[.62rem]">Until the next celebration</p>
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {units.map(([key, label]) => (
          <div key={key} className="min-w-0">
            <span className="gold-text block font-display text-2xl font-semibold leading-none tabular-nums sm:text-4xl" aria-label={`${remaining[key]} ${label.toLowerCase()}`}>
              {String(remaining[key]).padStart(2, "0")}
            </span>
            <span className="mt-1 block truncate font-sans text-[.58rem] uppercase tracking-[.18em] text-mist/75 sm:text-[.65rem]">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Door({ side, open }) {
  const left = side === "l";
  const doorPath = left ? "M40 560V150A160 160 0 0 1 200 -10V560Z" : "M200 -10A160 160 0 0 1 360 150V560H200Z";
  const upperPanel = left ? "M62 322V158A138 138 0 0 1 178 32V322Z" : "M222 32A138 138 0 0 1 338 158V322H222Z";
  const lowerPanel = left ? "M62 346H178V532H62Z" : "M222 346H338V532H222Z";
  return (<motion.g initial={false} animate={{ x: open ? (left ? -150 : 150) : 0, rotate: open ? (left ? -7 : 7) : 0 }} transition={{ duration: 1.8, ease: [0.6, 0, 0.2, 1], delay: left ? 0 : 0.12 }} style={{ transformOrigin: left ? "0% 50%" : "100% 50%", transformBox: "fill-box" }}>
    <path d={doorPath} fill="url(#door-black)" stroke="url(#rose-gold)" strokeWidth="6" />
    <path d={doorPath} fill="url(#lattice)" opacity=".42" />
    <path d={upperPanel} fill="#f2c46d" opacity=".1" stroke="#f2c46d" strokeOpacity=".72" strokeWidth="3" />
    <path d={lowerPanel} fill="none" stroke="#f2c46d" strokeOpacity=".72" strokeWidth="3" />
    <path d={upperPanel} fill="none" stroke="#fff0b8" strokeOpacity=".22" strokeWidth="1" transform="translate(0 7) scale(1 .93)" />
    <circle cx={left ? 186 : 214} cy="360" r="9" fill="url(#brass)" stroke="#fff0b8" strokeWidth="2" />
    <circle cx={left ? 186 : 214} cy="360" r="3" fill="#8f1748" />
  </motion.g>);
}
export function Opening({ onOpen, onEnter }) {
  const [open, setOpen] = useState(false);
  const vines = useMemo(() => Array.from({ length: 34 }, (_, i) => { const a = Math.PI + (i / 33) * Math.PI; return { x: 200 + Math.cos(a) * 176, y: 150 + Math.sin(a) * 150 * 0.98 + (i % 3) * 3, r: (a * 180) / Math.PI + (i % 2 ? 40 : -40), s: 0.5 + (i % 4) * 0.12 }; }), []);
  const go = () => { setOpen(true); onOpen(); };
  return (
    <div className="relative flex w-full flex-col items-center gap-3 text-center">
      <motion.p className="label" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1.2 }}>{open ? "Welcome to your day" : "30 December · Something is waiting behind these doors"}</motion.p>
      <div className="relative" style={{ width: "min(88vw,460px,calc(58svh*0.714))" }}>
        <motion.div aria-hidden="true" className="absolute left-1/2 top-[30%] -translate-x-1/2 rounded-full" initial={false} animate={{ opacity: open ? 1 : 0.55, scale: open ? 3.2 : 1 }} transition={{ duration: 2.2 }} style={{ width: "70%", aspectRatio: "1", background: "radial-gradient(circle,rgba(255,218,150,.95),rgba(255,170,90,.35) 50%,transparent 70%)" }} />
        <svg viewBox="0 -24 400 584" className="relative w-full" role="img" aria-label="A pair of black and gold birthday doors, glowing with light from behind">
          <defs><pattern id="lattice" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H26M0 0V26" stroke="#f2c46d" strokeOpacity=".5" strokeWidth="1.6" fill="none" /></pattern>
            <radialGradient id="brass" cx=".3" cy=".3"><stop offset="0" stopColor="#fff0b8" /><stop offset=".45" stopColor="#f2c46d" /><stop offset="1" stopColor="#8c6826" /></radialGradient>
            <linearGradient id="rose-gold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff0b8" /><stop offset=".45" stopColor="#f2c46d" /><stop offset="1" stopColor="#8c6826" /></linearGradient>
            <linearGradient id="door-black" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#372219" /><stop offset=".42" stopColor="#120d0a" /><stop offset="1" stopColor="#050403" /></linearGradient>
            <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset=".5" stopColor="#f2c46d" /><stop offset="1" stopColor="#b87333" /></linearGradient></defs>
          <path d="M30 560V150A170 150 0 0 1 370 150V560Z" fill="url(#beam)" />
          <Door side="l" open={open} /><Door side="r" open={open} />
          <motion.rect x="194" y="0" width="12" height="560" fill="url(#rose-gold)" initial={false} animate={{ opacity: open ? 0 : [0.72, 1, 0.72] }} transition={open ? { duration: 0.4 } : { duration: 2.4, repeat: Infinity }} style={{ filter: "drop-shadow(0 0 12px #f2c46d)" }} />
          <path d="M30 560V150A170 150 0 0 1 370 150V560" fill="none" stroke="url(#rose-gold)" strokeWidth="10" /><path d="M16 560V150A184 164 0 0 1 384 150V560" fill="none" stroke="#f2c46d" strokeOpacity=".8" strokeWidth="3" />
          <path d="M190 -12h20l-10 22z" fill="#f2c46d" transform="translate(0 2)" />
          {vines.map((v, i) => (<path key={i} d="M0 0C10-14 30-14 40 0C30 14 10 14 0 0Z" fill={i % 3 ? "#8c6826" : "#f2c46d"} transform={`translate(${v.x} ${v.y}) rotate(${v.r}) scale(${v.s})`} />))}
          {vines.filter((_, i) => i % 6 === 2).map((v, i) => (<g key={"f" + i} transform={`translate(${v.x} ${v.y})`}><circle r="8" fill="#8f1748" /><circle r="3.5" fill="#fff0b8" /></g>))}
        </svg>
        <div className="pointer-events-none absolute inset-x-0 top-[38%] -translate-y-1/2 px-2">
          <h1 className="w-full px-2 font-display text-[clamp(1.55rem,7vw,4.2rem)] font-extrabold italic leading-[.9] tracking-[-.04em] text-cream" aria-label="Hoora Abbas Naqvi">
            {["Hoora", "Abbas Naqvi"].map((w, i) => (<span key={w} className="block overflow-hidden pb-[.12em]"><motion.span aria-hidden="true" className={`block whitespace-nowrap text-center text-[#fffdfd] [filter:drop-shadow(0_3px_12px_rgba(143,23,72,.75))] ${i === 1 ? "text-[clamp(1.15rem,5.6vw,3.6rem)]" : ""}`} initial={false} animate={{ y: open ? 0 : "115%" }} transition={{ duration: 1.5, ease, delay: open ? 1.5 + i * 0.35 : 0 }}>{w}</motion.span></span>))}
          </h1>
        </div>
      </div>
      {!open ? (<motion.button type="button" className="btn" onClick={go} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>Open the surprise</motion.button>)
        : (<motion.button type="button" className="btn" onClick={onEnter} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.4 }}>Enter the celebration</motion.button>)}
      <p className="font-sans text-xs text-mist/80">Music is optional. The player is at the top right.</p>
    </div>);
}
export function Celebration({ onDone }) {
  const text = "HAPPY BIRTHDAY".split("");
  return (
    <div className="relative flex w-full max-w-6xl flex-col items-center text-center">
      <svg viewBox="0 0 1000 150" className="w-full" aria-hidden="true">
        <path d="M0 10Q500 150 1000 10" stroke="#e9d9b0" strokeWidth="2" fill="none" />
        {text.map((c, i) => {
          if (c === " ") return null; const j = i > 5 ? i - 1 : i, t = (j + 0.6) / 13.2, x = 1000 * t, y = (1 - t) * (1 - t) * 10 + 2 * t * (1 - t) * 150 + t * t * 10; return (
            <motion.g key={i} style={{ transformOrigin: `${x}px ${y}px` }} initial={{ rotate: 0, opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1, rotate: [-3, 3, -3] }} transition={{ opacity: { delay: 0.3 + i * 0.07 }, scale: { delay: 0.3 + i * 0.07, type: "spring" }, rotate: { duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut" } }}>
              <path d={`M${x - 28} ${y} L${x + 28} ${y} L${x} ${y + 62}Z`} fill={FLAGS[i % FLAGS.length]} /><text x={x} y={y + 30} textAnchor="middle" fontSize="26" fontWeight="800" fill="#1b1206" fontFamily="serif">{c}</text></motion.g>);
        })}
      </svg>
      <motion.p className="label mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }}>The ballroom is yours</motion.p>
      <h2 className="mt-1 font-display text-[clamp(2.8rem,9vw,7rem)] font-semibold italic leading-[.98]" aria-label="Hoora Abbas Naqvi">
        {"Hoora Abbas Naqvi".split("").map((c, i) => (<motion.span key={i} aria-hidden="true" className="gold-text inline-block whitespace-pre" initial={{ opacity: 0, y: 50, filter: "blur(10px)", rotate: 6 }} animate={{ opacity: 1, y: 0, filter: "blur(0px)", rotate: 0 }} transition={{ delay: 1.6 + i * 0.07, duration: 0.9, ease }}>{c}</motion.span>))}
      </h2>
      <motion.p className="mt-4 max-w-xl font-serif text-xl italic text-mist sm:text-2xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3, duration: 1.2 }}>Every lamp, gold spark and midnight bloom is here for you. Come and make a wish.</motion.p>
      <Countdown />
      <motion.button type="button" className="btn mt-6" onClick={onDone} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.5 }}>Go to the cake</motion.button>
    </div>);
}
