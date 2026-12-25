"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ConfettiDots, GiftAct, LanternAct, PostcardAct, PresenceAct, SnowglobeAct } from "./Acts";

/* Santa's sleigh — artwork extracted from the Stitch design's glide animation. */
function SantaSleigh() {
  return (
    <svg viewBox="0 0 220 72" className="w-44 h-16 drop-shadow-md" role="img" aria-label="Santa in his sleigh pulled by reindeer, flying across the sky">
      <path d="M18 48 C34 48, 54 44, 68 32 L76 32 C72 44, 58 54, 18 54 Z" fill="#8E0026" />
      <path d="M14 54 L78 54 C84 54, 88 50, 88 46" stroke="#F4C430" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="48" cy="24" r="9" fill="#8E0026" />
      <circle cx="48" cy="18" r="5" fill="#FFDBCA" />
      <path d="M43 16 L48 8 L54 16 Z" fill="#BA0035" />
      <line x1="76" y1="38" x2="188" y2="34" stroke="#F4C430" strokeWidth="1.5" strokeDasharray="3 3" />
      <g transform="translate(120, 22)">
        <ellipse cx="14" cy="16" rx="11" ry="6" fill="#9D4300" />
        <circle cx="24" cy="9" r="4.5" fill="#9D4300" />
        <circle cx="28" cy="9" r="2" fill="#E11D48" />
      </g>
      <g transform="translate(166, 18)">
        <ellipse cx="14" cy="16" rx="11" ry="6" fill="#9D4300" />
        <circle cx="24" cy="9" r="4.5" fill="#9D4300" />
        <circle cx="28" cy="9" r="2.2" fill="#E11D48" />
      </g>
    </svg>
  );
}

const SCENE_BG = [
  "linear-gradient(160deg,#E7ECFF 0%,#FAF8FF 55%,#FFE9D6 100%)",
  "linear-gradient(160deg,#E7ECFF 0%,#FAF8FF 55%,#FFE9D6 100%)",
  "linear-gradient(160deg,#FFE3EE 0%,#FFF5F8 50%,#E7ECFF 100%)",
  "linear-gradient(160deg,#FFDCEC 0%,#FAF8FF 55%,#E7ECFF 100%)",
  "linear-gradient(160deg,#FFF3D6 0%,#FAF8FF 55%,#FFE9D6 100%)",
  "linear-gradient(160deg,#FFF3D6 0%,#FAF8FF 50%,#E7ECFF 100%)",
];

export default function Theater() {
  /* One name field, like Stitch: "Clara Noel" -> firstName "Clara" flows into every act as a prop. */
  const [nameInput, setNameInput] = useState("");
  const [scene, setScene] = useState(0);
  const snowCanvas = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const santaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const f = q.get("first") || localStorage.getItem("wishes-first") || "";
    const l = q.get("last") || localStorage.getItem("wishes-last") || "";
    if (f || l) setNameInput(`${f} ${l}`.trim());
  }, []);

  const firstName = useMemo(() => {
    const f = nameInput.trim().split(/\s+/)[0];
    return f ? f.charAt(0).toUpperCase() + f.slice(1) : "Friend";
  }, [nameInput]);
  const lastName = useMemo(() => nameInput.trim().split(/\s+/).slice(1).join(" "), [nameInput]);
  const fullName = useMemo(() => {
    const full = `${firstName} ${lastName}`.trim();
    return full === "Friend" ? "Friend" : full.replace(/\b\w/g, (c) => c.toUpperCase());
  }, [firstName, lastName]);

  useEffect(() => {
    if (!nameInput.trim()) return;
    localStorage.setItem("wishes-first", firstName);
    localStorage.setItem("wishes-last", lastName);
    const q = new URLSearchParams({ first: firstName, last: lastName });
    window.history.replaceState(null, "", `?${q.toString()}`);
  }, [nameInput, firstName, lastName]);

  const goTo = (n: number) => setScene(Math.max(0, Math.min(5, n)));

  /* Scene reveal: animated on button click/navigation only — no scroll triggers. */
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !sceneRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(sceneRef.current, { opacity: 0, x: 48 }, { opacity: 1, x: 0, duration: .55, ease: "power3.out" });
      gsap.fromTo("[data-enter]", { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .08, ease: "power3.out", delay: .12 });
    }, sceneRef);
    return () => { ctx.revert(); };
  }, [scene]);

  /* Santa glides across the sky strip on every scene reveal; baubles sway + aurora breathes in the prologue. */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tweens: gsap.core.Tween[] = [];
    if (!reduced && santaRef.current) {
      tweens.push(gsap.fromTo(santaRef.current,
        { x: -260 },
        { x: window.innerWidth + 60, duration: 8, delay: .25, ease: "none" }));
      tweens.push(gsap.to(santaRef.current.firstElementChild, { y: -10, duration: 1.1, yoyo: true, repeat: -1, ease: "sine.inOut" }));
    }
    if (scene === 0 && !reduced) {
      gsap.utils.toArray<HTMLElement>("[data-bauble]").forEach((el, i) =>
        tweens.push(gsap.to(el, { y: 8, rotate: i % 2 ? -4 : 4, duration: 1.6 + i * .3, yoyo: true, repeat: -1, ease: "sine.inOut" })));
      const aurora = document.querySelector<HTMLElement>("[data-aurora]");
      if (aurora) tweens.push(gsap.to(aurora, { opacity: .6, duration: 2.6, yoyo: true, repeat: -1, ease: "sine.inOut" }));
    }
    return () => { tweens.forEach((t) => t.kill()); };
  }, [scene]);

  /* Canvas snowfall */
  useEffect(() => {
    const canvas = snowCanvas.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const g = canvas.getContext("2d");
    if (!g) return;
    let raf = 0;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const flakes = Array.from({ length: 70 }, () => ({
      x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight,
      r: .8 + Math.random() * 2, s: .35 + Math.random() * .9, drift: Math.random() * 1 - .5,
    }));
    const tick = () => {
      g.clearRect(0, 0, canvas.width, canvas.height);
      g.fillStyle = "rgba(255,255,255,.7)";
      for (const f of flakes) {
        g.beginPath(); g.arc(f.x, f.y, f.r, 0, Math.PI * 2); g.fill();
        f.y += f.s; f.x += f.drift;
        if (f.y > canvas.height) { f.y = -4; f.x = Math.random() * canvas.width; }
        if (f.x > canvas.width) f.x = 0; if (f.x < 0) f.x = canvas.width;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  const focusName = () => {
    goTo(0);
    setTimeout(() => inputRef.current?.focus(), 350);
  };

  return (
    <div className="md:h-dvh md:overflow-hidden" style={{ background: SCENE_BG[scene] }}>
      <canvas ref={snowCanvas} className="pointer-events-none fixed inset-0 z-40 opacity-50" aria-hidden />

      {/* Normal-flow page: header, Santa's sky strip, scene and footer all scroll naturally — nothing sticky or fixed. */}
      <div ref={scrollRef} className="relative md:h-full md:overflow-y-auto no-scrollbar [touch-action:pan-y]">
        <header className="relative px-3 sm:px-6 lg:px-10 pt-4">
          <ConfettiDots />
          <div className="relative max-w-6xl mx-auto flex items-start justify-between gap-4">
            <button onClick={() => goTo(0)} className="flex items-center gap-3 text-left min-h-[44px]" aria-label="Winter Theater — back to prologue">
              <span className="grid place-items-center w-12 h-12 rounded-full bg-cobalt text-white text-xl shadow-theater" aria-hidden>🎭</span>
              <span>
                <span className="block font-extrabold text-lg leading-tight text-cobalt-deep">Winter Theater</span>
                <span className="block font-mono text-[10px] sm:text-xs tracking-[.2em] text-cobalt-deep/60">DEC 25 · EDITION 2026</span>
              </span>
            </button>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white shadow px-4 py-2.5 font-bold text-cobalt-deep text-sm sm:text-base">
                ☆ Starring <span className="text-cobalt font-extrabold">{firstName}</span>
              </span>
              <button onClick={focusName} aria-label="Edit your name" className="grid place-items-center w-11 h-11 rounded-full bg-white shadow text-cobalt text-lg min-h-[44px] hover:bg-porcelain">✎</button>
            </div>
          </div>
        </header>

        {/* Santa's flight path — its own strip in normal flow, never underneath the header */}
        <div className="relative h-16 sm:h-[72px] overflow-hidden pointer-events-none" aria-hidden>
          <div ref={santaRef} className="absolute top-0 left-0 will-change-transform">
            <SantaSleigh />
          </div>
        </div>
        <div ref={sceneRef} key={scene} className="md:min-h-full flex flex-col">
          {scene === 0 && (
            <section id="prologue" className="relative flex-1 flex flex-col justify-center px-3 sm:px-6 lg:px-10 py-5 overflow-hidden">
              <ConfettiDots />
              <div className="relative w-full max-w-6xl mx-auto bg-white squircle shadow-theater overflow-hidden grid md:grid-cols-2">
                <div className="relative min-h-[260px] md:min-h-full">
                  <Image src="/stitch/aurora-village.jpg" alt="Aurora over a snowy village at Christmas Eve" fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" priority />
                  <span data-aurora className="absolute inset-0 bg-gradient-to-tr from-emerald-300/30 via-cyan-300/20 to-orange-300/30 mix-blend-screen opacity-30 pointer-events-none" aria-hidden />
                  <span data-bauble className="absolute -top-1 left-[14%] flex flex-col items-center" aria-hidden><span className="w-px h-6 bg-white/70" /><span className="w-7 h-7 rounded-full bg-gradient-to-b from-[#FF8D4B] to-tangerine shadow-warm" /></span>
                  <span data-bauble className="absolute -top-1 right-[18%] flex flex-col items-center" aria-hidden><span className="w-px h-9 bg-white/70" /><span className="w-6 h-6 rounded-full bg-gradient-to-b from-emerald-400 to-emerald-600 shadow" /></span>
                  <span data-bauble className="absolute -top-1 left-[46%] hidden sm:flex flex-col items-center" aria-hidden><span className="w-px h-5 bg-white/70" /><span className="w-5 h-5 rounded-full bg-gradient-to-b from-gold to-[#E8A317] shadow-warm" /></span>
                </div>

                <div className="p-7 sm:p-10 flex flex-col justify-center">
                  <p data-enter>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF1E0] text-tangerine-deep font-mono text-[11px] sm:text-xs tracking-[.18em] uppercase px-4 py-2">
                      ✦ Personalized Holiday Story
                    </span>
                  </p>
                  <h1 data-enter className="font-display text-4xl sm:text-5xl xl:text-6xl leading-[1.08] text-cobalt-deep mt-5">
                    Step inside your Christmas wish theater.
                  </h1>
                  <p data-enter className="mt-5 text-lg text-cobalt-deep/70 leading-relaxed">
                    Enter your name to illuminate the stage — then unwrap four interactive, animated holiday wishes made just for you, {firstName}.
                  </p>

                  <form
                    data-enter
                    onSubmit={(e) => { e.preventDefault(); goTo(1); }}
                    className="mt-8"
                  >
                    <label htmlFor="celebrant" className="block font-extrabold text-cobalt-deep mb-3">Who are we celebrating tonight?</label>
                    <div className="flex items-center gap-2 rounded-full bg-[#EEF0FF] border-2 border-transparent focus-within:border-cobalt px-5 py-1.5 transition">
                      <span className="text-cobalt text-xl" aria-hidden>❀</span>
                      <label htmlFor="celebrant" className="sr-only">Your full name — your first name will star in every act</label>
                      <input
                        id="celebrant" ref={inputRef} value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        placeholder="Type your name to begin..." autoComplete="name"
                        className="w-full bg-transparent outline-none py-3 text-lg font-semibold text-cobalt-deep placeholder:text-cobalt-deep/45 min-h-[44px]"
                      />
                    </div>
                    <p aria-live="polite" className="mt-3 text-cobalt-deep/60 font-medium">
                      ✦ Press Enter or tap <strong className="text-cobalt-deep">Unwrap Your Wishes</strong> — starring <span className="text-cobalt font-extrabold">{fullName}</span>.
                    </p>
                    <button type="submit" className="mt-5 inline-flex items-center gap-3 rounded-full bg-cobalt text-white font-extrabold text-lg px-9 py-4 min-h-[52px] shadow-theater hover:bg-cobalt-bright hover:scale-[1.02] active:scale-95 transition">
                      Unwrap Your Wishes <span aria-hidden>→</span>
                    </button>
                  </form>

                  <p data-enter className="mt-8 font-mono text-[10px] sm:text-[11px] tracking-[.25em] uppercase text-cobalt-deep/45">
                    Click through every act · Starring {fullName}
                  </p>
                </div>
              </div>
            </section>
          )}

          {scene === 1 && <SnowglobeAct firstName={firstName} onNavigate={goTo} />}
          {scene === 2 && <GiftAct firstName={firstName} onNavigate={goTo} />}
          {scene === 3 && <PostcardAct firstName={firstName} fullName={fullName} onNavigate={goTo} />}
          {scene === 4 && <LanternAct firstName={firstName} onNavigate={goTo} />}
          {scene === 5 && <PresenceAct firstName={firstName} fullName={fullName} onNavigate={goTo} />}
        </div>

        <footer className="relative px-5 py-4 text-center">
          <p className="font-mono text-[10px] sm:text-xs tracking-widest uppercase text-cobalt-deep/50">
            {scene === 0 ? "Prologue" : `Act ${["", "I", "II", "III", "IV", "V"][scene]} of V`} · Dec 25, 2026 · Starring {fullName}
          </p>
        </footer>
      </div>
    </div>
  );
}
