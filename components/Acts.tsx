"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import jesusVerses from "@/data/jesus-verses.json";

/* ---------- shared chrome (matches Stitch "Winter Theater") ---------- */

const DOTS = [
  { l: "4%", t: "12%", c: "#FD761A", s: 8 }, { l: "22%", t: "6%", c: "#436CF5", s: 6 },
  { l: "48%", t: "16%", c: "#BA0035", s: 7 }, { l: "70%", t: "8%", c: "#F4C430", s: 6 },
  { l: "88%", t: "20%", c: "#06B6D4", s: 8 }, { l: "12%", t: "72%", c: "#10B981", s: 6 },
  { l: "92%", t: "78%", c: "#FD761A", s: 7 }, { l: "60%", t: "88%", c: "#436CF5", s: 6 },
];

export function ConfettiDots() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {DOTS.map((d, i) => (
        <span key={i} className="absolute rounded-full opacity-70" style={{ left: d.l, top: d.t, width: d.s, height: d.s, background: d.c }} />
      ))}
    </div>
  );
}

export function HoldPill({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold ${light ? "bg-white text-cobalt shadow" : "bg-[#EEF0FF] text-tangerine-deep"}`}>
      <svg width="20" height="16" viewBox="0 0 24 18" aria-hidden className="shrink-0">
        <circle cx="12" cy="5" r="3.2" fill="#F2C49B" />
        <path d="M2 10h20l-3 7H5z" fill="#B45500" />
        <path d="M2 10h20l-1 2.5H3z" fill="#8A3E00" />
      </svg>
      Hold: Baby Jesus Blessing
    </span>
  );
}

export function RevealCard({
  icon, tile, title, teaser, children,
}: {
  icon: string; tile: string; title: string; teaser: string; children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open && bodyRef.current) gsap.fromTo(bodyRef.current, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: .55, ease: "power3.out" });
  }, [open ]);
  return (
    <article data-enter className="squircle bg-[#EEF0FF] p-6 sm:p-7 text-left">
      <button onClick={() => setOpen((v) => !v)} aria-expanded={open} className="w-full text-left min-h-[44px]">
        <span className={`inline-grid place-items-center w-14 h-14 rounded-2xl text-white text-2xl shadow mb-5 ${tile}`} aria-hidden>{icon}</span>
        <h3 className="text-2xl font-extrabold text-cobalt-deep mb-2">{title}</h3>
        <p className="font-semibold text-cobalt-deep/65">{open ? "Tap to close" : teaser}</p>
      </button>
      <div ref={bodyRef} className="overflow-hidden" style={{ height: open ? "auto" : 0 }}>
        <div className="pt-3 text-cobalt-deep/75 leading-relaxed font-medium">{children}</div>
      </div>
    </article>
  );
}

const bluePill = "inline-flex items-center gap-2 rounded-full bg-cobalt text-white font-extrabold px-7 py-3.5 min-h-[44px] shadow hover:bg-cobalt-bright transition";
const brownPill = "inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#B45500] to-tangerine-deep text-white font-extrabold px-8 py-4 min-h-[44px] shadow-warm hover:brightness-110 active:scale-95 transition";

function Shell({ id, bg, children }: { id: string; bg: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative md:min-h-full flex flex-col justify-center px-3 sm:px-6 lg:px-10 py-5 overflow-x-clip" style={{ background: bg }}>
      <ConfettiDots />
      <div className="relative w-full max-w-6xl mx-auto bg-white squircle shadow-theater px-5 sm:px-8 py-6 sm:py-8">{children}</div>
    </section>
  );
}

type Nav = { onNavigate: (scene: number) => void };

/* ---------- Act I : Snowglobe ---------- */

export function SnowglobeAct({ firstName, onNavigate }: { firstName: string } & Nav) {
  const globeRef = useRef<HTMLDivElement>(null);
  const snowRef = useRef<HTMLDivElement>(null);
  const [shakes, setShakes] = useState(0);
  const flakes = useMemo(() => Array.from({ length: 36 }, (_, i) => ({
    left: (i * 37) % 92 + 4, size: 3 + (i % 4) * 2, delay: (i % 10) * .35, dur: 2.4 + (i % 5) * .7,
  })), []);

  useEffect(() => {
    if (!snowRef.current) return;
    const dots = snowRef.current.querySelectorAll(".flake");
    const tweens = Array.from(dots).map((d, i) =>
      gsap.fromTo(d, { y: -12, opacity: 0 }, { y: 300, opacity: 1, duration: flakes[i].dur, delay: flakes[i].delay, repeat: -1, ease: "power1.in" }));
    return () => { tweens.forEach((t) => t.kill()); };
  }, [flakes]);

  const shake = () => {
    setShakes((s) => s + 1);
    if (globeRef.current) {
      gsap.timeline()
        .to(globeRef.current, { rotate: -6, x: -10, duration: .09, repeat: 5, yoyo: true, ease: "power1.inOut" })
        .to(globeRef.current, { rotate: 0, x: 0, duration: .6, ease: "elastic.out(1,.4)" });
    }
    gsap.fromTo(snowRef.current?.querySelectorAll(".flake") || [], { scale: 1.8 }, { scale: 1, duration: 1.4, stagger: { each: .01, from: "random" } });
  };

  return (
    <Shell id="act-1" bg="linear-gradient(160deg,#E7ECFF 0%,#FAF8FF 55%,#FFE9D6 100%)">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div data-enter className="text-center">
          <div ref={globeRef} className="relative mx-auto w-52 h-52 sm:w-64 sm:h-64 xl:w-72 xl:h-72 rounded-full overflow-hidden ring-8 ring-white shadow-theater will-change-transform" aria-label={`Snowglobe of Santa's sleigh over a village, for ${firstName}`}>
            <Image src="/stitch/sleigh.jpg" alt="Santa in his sleigh flying over a snowy village under a crescent moon" fill className="object-cover" sizes="(max-width:640px) 288px, 380px" priority />
            <div ref={snowRef} className="absolute inset-0 pointer-events-none" aria-hidden>
              {flakes.map((f, i) => (
                <span key={i} className="flake absolute rounded-full bg-white shadow" style={{ left: `${f.left}%`, top: 0, width: f.size, height: f.size }} />
              ))}
            </div>
          </div>
          <span className="inline-block mt-5 rounded-full bg-gradient-to-b from-[#B45500] to-tangerine-deep text-white font-mono text-xs tracking-[.25em] px-6 py-2.5 shadow-warm">NORTH STAR · 2026</span>
        </div>
        <div>
          <p data-enter className="font-mono text-xs sm:text-sm tracking-[.18em] uppercase text-cobalt mb-4">Act I · Star of Bethlehem &amp; Snowglobe</p>
          <div data-enter className="mb-6"><HoldPill /></div>
          <h2 data-enter className="font-display text-4xl sm:text-6xl leading-[1.05] text-cobalt-deep">
            Merry Christmas &amp; Starlight for <span className="text-cobalt">{firstName}</span>
          </h2>
          <p data-enter className="mt-5 text-lg text-cobalt-deep/70 leading-relaxed max-w-xl">
            Under the gentle glow of the North Star, may the wonder of Jesus’ birth fill your home with peace, grace, and Merry Christmas joy, {firstName}.
          </p>
          <div data-enter className="flex flex-wrap gap-4 mt-8">
            <button onClick={shake} className={brownPill}>❄ Shake Snowglobe {shakes > 0 && `(${shakes})`}</button>
            <button onClick={() => onNavigate(2)} className={bluePill}>Continue to Act II →</button>
          </div>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-5 mt-10">
        <RevealCard icon="★" tile="bg-cobalt" title="North Star Light" teaser={`Click to reveal your Star of Bethlehem blessing, ${firstName}.`}>
          A star stood still over Bethlehem — and tonight one is lit over you, {firstName}. May it guide every room you enter this year and make the way home feel short.
        </RevealCard>
        <RevealCard icon="⛪" tile="bg-tangerine-deep" title="Manger Peace" teaser="Click to reveal your Nativity blessing.">
          In a quiet manger, peace arrived small and bright. {firstName}, may your home hold that same tender calm — warm bread, soft light, and the people you love close by.
        </RevealCard>
        <RevealCard icon="🌲" tile="bg-ruby" title="Merry & Bright" teaser="Click to reveal your Merry Christmas wish.">
          May this Christmas wrap you in calm mornings, bright laughter, and quiet magic, {firstName} — stockings full, and hearts fuller.
        </RevealCard>
      </div>
    </Shell>
  );
}

/* ---------- Act II : Gifts ---------- */

const GIFTS = [
  { icon: "🎁", tile: "bg-cobalt", title: "Christmas Eve Joy", teaser: "Tap below to untie this festive box and reveal your wish.", wish: (n: string) => `May your Christmas Eve glow with candlelight, joyful carols, and warm laughter around the tree. Unwrapped with love for you, ${n}.` },
  { icon: "⛪", tile: "bg-tangerine-deep", title: "Bethlehem Peace", teaser: "Tap below to untie this festive box and reveal your Nativity wish.", wish: (n: string) => `Peace be with you, ${n} — the still, Bethlehem kind that settles a whole house like fresh snow.` },
  { icon: "★", tile: "bg-ruby", title: "North Star Hope", teaser: "Tap below to untie this festive box and reveal your starlight wish.", wish: (n: string) => `Follow the brightest light, ${n}. Your North Star hopes for 2027 are closer than they look tonight.` },
];

export function GiftAct({ firstName, onNavigate }: { firstName: string } & Nav) {
  const [open, setOpen] = useState<boolean[]>([true, false, false]);
  return (
    <Shell id="act-2" bg="linear-gradient(160deg,#FFE3EE 0%,#FFF5F8 50%,#E7ECFF 100%)">
      <p data-enter className="font-mono text-xs sm:text-sm tracking-[.18em] uppercase text-tangerine-deep mb-4">Act II · Christmas Eve &amp; Nativity Gifts</p>
      <h2 data-enter className="font-display text-4xl sm:text-6xl leading-[1.05] text-cobalt-deep">
        Three Blessings Tied for <span className="text-tangerine-deep">{firstName}</span>
      </h2>
      <div data-enter className="flex flex-wrap items-center gap-4 mt-6 mb-10">
        <HoldPill />
        <button onClick={() => onNavigate(3)} className={bluePill}>Continue to Act III →</button>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        {GIFTS.map((g, i) => (
          <article key={g.title} data-enter className="squircle bg-[#EEF0FF] p-6 sm:p-7">
            <span className={`inline-grid place-items-center w-14 h-14 rounded-2xl text-white text-2xl shadow mb-5 -rotate-3 ${g.tile}`} aria-hidden>{g.icon}</span>
            <h3 className="text-2xl font-extrabold text-cobalt-deep mb-2">{g.title}</h3>
            <p className="font-semibold text-cobalt-deep/65 leading-relaxed min-h-[72px]">
              {open[i] ? g.wish(firstName) : g.teaser}
            </p>
            <button
              onClick={() => setOpen((s) => s.map((v, j) => (j === i ? !v : v)))}
              aria-expanded={open[i]}
              className={`mt-4 rounded-full px-6 py-3 min-h-[44px] font-extrabold text-white shadow transition active:scale-95 ${open[i] ? "bg-ruby" : "bg-cobalt hover:bg-cobalt-bright"}`}
            >
              {open[i] ? "🎉 Unwrapped!" : "🎀 Untie Ribbon"}
            </button>
          </article>
        ))}
      </div>
    </Shell>
  );
}

/* ---------- Act III : Postcard ---------- */

export function PostcardAct({ firstName, fullName, onNavigate }: { firstName: string; fullName: string } & Nav) {
  const [flipped, setFlipped] = useState(false);
  return (
    <Shell id="act-3" bg="linear-gradient(160deg,#FFDCEC 0%,#FAF8FF 55%,#E7ECFF 100%)">
      <div className="text-center">
        <div data-enter><HoldPill /></div>
        <p data-enter className="font-mono text-xs sm:text-sm tracking-[.18em] uppercase text-ruby mt-5">Act III · Christmas Eve &amp; Starlight Keepsake</p>
        <h2 data-enter className="font-display text-4xl sm:text-6xl leading-[1.05] text-cobalt-deep mt-3">
          A Christmas Eve Postcard for <span className="text-ruby">{firstName}</span>
        </h2>
      </div>

      <div data-enter className="postcard-3d max-w-3xl mx-auto mt-10">
        <button
          onClick={() => setFlipped((v) => !v)}
          aria-pressed={flipped}
          aria-label={`Postcard addressed to ${fullName}. ${flipped ? "Showing letter inside. Tap to flip to cover." : "Tap to flip and read the blessing inside."}`}
          className="block w-full text-left"
        >
          <div className="postcard-inner relative w-full min-h-[380px] sm:min-h-0 sm:aspect-[16/10] transition-transform duration-700" style={{ transform: `${flipped ? "rotateY(180deg) " : ""}rotate(-1.5deg)` }}>
            <div className="face-front absolute inset-0 squircle bg-gradient-to-br from-cobalt to-[#2151DA] text-white p-5 sm:p-10 shadow-theater overflow-y-auto no-scrollbar">
              <p className="font-mono text-[10px] sm:text-xs tracking-[.22em] uppercase text-white/70">Christmas Eve · Dec 25, 2026 ✦</p>
              <p className="font-display text-[22px] sm:text-4xl lg:text-5xl leading-snug sm:leading-[1.18] mt-4 sm:mt-6">
                “Dear <span className="text-gold">{firstName}</span>, beneath the North Star on this Christmas Eve, may the joy of Jesus’ birth fill your heart with peace, love, and Merry Christmas wonder.”
              </p>
              <p className="mt-5 text-right font-semibold text-white/75 text-sm">Tap to flip to cover ↻</p>
              <span className="absolute top-5 right-6 text-gold text-xl sm:text-2xl" aria-hidden>★</span>
            </div>
            <div className="face-back absolute inset-0 squircle bg-white p-5 sm:p-10 shadow-theater border-2 border-dashed border-cobalt/25 overflow-y-auto no-scrollbar">
              <p className="font-mono text-[10px] sm:text-xs tracking-[.22em] uppercase text-tangerine-deep">North Pole Express ✓ · Christmas Eve Delivery</p>
              <p className="font-display text-2xl sm:text-3xl mt-4 sm:mt-5 text-cobalt-deep">Addressed to {fullName}</p>
              <p className="mt-3 text-sm sm:text-base text-cobalt-deep/75 leading-relaxed font-medium">
                Dear {firstName} — postmarked under Bethlehem’s star and carried all night just for you. May your holidays glow with kindness and magic, your table be full, and your heart stamped with love.
              </p>
              <p className="mt-4 font-display text-lg sm:text-xl text-ruby">— With warmth from the Winter Theater ❄</p>
              <span className="absolute top-5 right-6 text-3xl sm:text-4xl -rotate-12" aria-hidden>✉️</span>
            </div>
          </div>
        </button>
      </div>

      <div data-enter className="flex flex-wrap justify-center gap-4 mt-10">
        <button onClick={() => setFlipped((v) => !v)} aria-pressed={flipped} className="rounded-full bg-ruby text-white font-extrabold px-8 py-4 min-h-[44px] shadow-ruby hover:bg-ruby-deep active:scale-95 transition">
          {flipped ? "Flip to cover" : "Flip Winter Postcard"} ↻
        </button>
        <button onClick={() => onNavigate(4)} className={bluePill}>Enter Grand Finale →</button>
      </div>

      <div className="grid md:grid-cols-2 gap-5 mt-10 text-left">
        <RevealCard icon="✉" tile="bg-tangerine" title="Bethlehem Postmark" teaser="Click to reveal your North Star postmark note.">
          Postmarked under Bethlehem’s star, this letter traveled all night for you, {firstName}. Its message: you are wished well — loudly — by everyone who knows your name.
        </RevealCard>
        <RevealCard icon="❤" tile="bg-ruby" title="Christmas Eve Seal" teaser="Click to break the wax seal and read your wish.">
          Consider the seal broken: may your Christmas Eve be merry, your table full, and your heart — like this postcard — sent with care, {firstName}.
        </RevealCard>
      </div>
    </Shell>
  );
}

/* ---------- Act IV : Lanterns ---------- */

export function LanternAct({ firstName, onNavigate }: { firstName: string } & Nav) {
  const [launched, setLaunched] = useState(0);
  const skyRef = useRef<HTMLDivElement>(null);
  const lanterns = useMemo(() => Array.from({ length: 9 }, (_, i) => ({
    left: 6 + i * 11, size: 34 + (i % 3) * 10, delay: i * .16,
    color: ["#FD761A", "#F4C430", "#FF5168"][i % 3],
  })), []);

  useEffect(() => {
    if (!skyRef.current) return;
    const els = skyRef.current.querySelectorAll(".lantern-float");
    const tweens = Array.from(els).map((el, i) =>
      gsap.to(el, { y: -14, rotate: i % 2 ? 6 : -6, duration: 1.6 + (i % 3) * .4, yoyo: true, repeat: -1, ease: "sine.inOut" }));
    return () => { tweens.forEach((t) => t.kill()); };
  }, []);

  useEffect(() => {
    if (!launched || !skyRef.current) return;
    const els = skyRef.current.querySelectorAll(".lantern-fly");
    gsap.fromTo(els, { y: 40, opacity: 1 }, { y: -340, opacity: 0, duration: 4.5, delay: (i: number) => lanterns[i]?.delay || 0, ease: "power1.out", stagger: .12 });
    gsap.set(els, { delay: 5.2, y: 40, opacity: 0 });
  }, [launched, lanterns]);

  return (
    <section id="act-4" className="relative md:min-h-full flex flex-col justify-center px-3 sm:px-6 lg:px-10 py-5 overflow-x-clip" style={{ background: "linear-gradient(160deg,#FFF3D6 0%,#FAF8FF 55%,#FFE9D6 100%)" }}>
      <ConfettiDots />
      <div data-enter className="relative max-w-6xl mx-auto squircle overflow-hidden bg-gradient-to-b from-[#2151DA] to-cobalt text-white shadow-theater px-5 sm:px-10 pt-12 pb-10 text-center">
        <div className="flex justify-center gap-6 sm:gap-10 mb-8" aria-hidden>
          <span className="lantern-float grid place-items-center w-12 h-16 sm:w-14 sm:h-20 rounded-[45%] bg-gradient-to-b from-[#FF8D4B] to-tangerine shadow-warm text-white text-2xl">☀</span>
          <span className="lantern-float grid place-items-center w-14 h-20 sm:w-16 sm:h-24 rounded-[45%] bg-gradient-to-b from-gold to-[#E8A317] shadow-warm -mt-3 text-cobalt-deep text-2xl">✦</span>
          <span className="lantern-float grid place-items-center w-12 h-16 sm:w-14 sm:h-20 rounded-[45%] bg-gradient-to-b from-[#FF7A90] to-ruby shadow-ruby text-white text-2xl">🎉</span>
        </div>
        <HoldPill light />
        <p className="font-mono text-xs sm:text-sm tracking-[.18em] uppercase text-white/70 mt-6">Act IV · Christmas Eve Grand Finale</p>
        <h2 className="font-display text-4xl sm:text-6xl xl:text-7xl leading-[1.05] mt-4">
          Merry Christmas, <span className="text-gold">{firstName}</span>!
        </h2>
        <p className="mt-5 text-lg text-white/85 leading-relaxed max-w-2xl mx-auto">
          Beneath the North Star on this holy Christmas Eve, may the blessing of Jesus’ birth and festive cheer light up your sky. Launch the wish lanterns to celebrate, {firstName}!
        </p>

        <div ref={skyRef} className="relative h-40 sm:h-52 mt-6" aria-hidden>
          {lanterns.map((l, i) => (
            <span key={i} className="lantern-fly lantern-glow absolute bottom-2 rounded-[45%] opacity-0"
              style={{ left: `${l.left}%`, width: l.size, height: l.size * 1.25, background: `linear-gradient(180deg, ${l.color}, #FD761A)` }} />
          ))}
          <span className="absolute top-2 right-[12%] text-gold text-3xl">★</span>
          <span className="absolute top-8 left-[16%] text-white/70">✦</span>
          <p className="absolute bottom-1 inset-x-0 text-center font-display text-xl text-white/80">
            {launched ? `${firstName}’s wishes are airborne 🏮` : "The sky is waiting for your wishes…"}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mt-4">
          <button onClick={() => setLaunched((n) => n + 1)} className="inline-flex items-center gap-2 rounded-full bg-tangerine text-white font-extrabold px-8 py-4 min-h-[44px] shadow-warm hover:bg-gold hover:text-cobalt-deep active:scale-95 transition">
            🏮 Launch Wish Lanterns {launched > 0 && `×${launched}`}
          </button>
          <button onClick={() => onNavigate(5)} className="inline-flex items-center gap-2 rounded-full bg-white text-cobalt font-extrabold px-8 py-4 min-h-[44px] shadow hover:bg-porcelain transition">Enter Act V · Sacred Presence →</button>
        </div>
      </div>
      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-5 mt-6">
        <RevealCard icon="★" tile="bg-gold text-cobalt-deep" title="Star of Bethlehem" teaser="Click to release this North Star blessing.">
          Released with the lanterns and aimed at the same star that guided the wise men — for you, {firstName}: direction, wonder, and a year lit from inside.
        </RevealCard>
        <RevealCard icon="🕯" tile="bg-tangerine" title="Christmas Eve Candlelight" teaser="Click to release this Christmas Eve wish.">
          One small flame, carried carefully through the cold. May {firstName}’s holidays hold many such lights — and may you always have hands nearby to shield yours.
        </RevealCard>
      </div>
    </section>
  );
}

/* ---------- Act V : Sacred Presence ---------- */

/* Artwork extracted verbatim from the Stitch Act V design (#jesus-svg), pupils/head grouped for gaze tracking. */
function JesusFigure({
  headRef, pupilsRef,
}: {
  headRef: React.MutableRefObject<SVGGElement | null>;
  pupilsRef: React.MutableRefObject<SVGGElement | null>;
}) {
  return (
    <svg viewBox="0 0 280 350" className="relative z-10 w-64 h-80 max-w-full drop-shadow-xl mx-auto" role="img" aria-label="Illustration of Jesus in a white tunic with a crimson and gold mantle, radiant halo, beneath the North Star">
      <g id="jesus-halo">
        <circle cx="140" cy="96" r="56" fill="#F4C430" opacity="0.22" />
        <circle cx="140" cy="96" r="44" stroke="#F4C430" strokeWidth="3" opacity="0.85" fill="none" />
        <circle cx="140" cy="96" r="36" stroke="#FAF8FF" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.75" fill="none" />
      </g>
      <g id="jesus-body">
        <path d="M98 154 C92 210, 82 288, 76 338 L204 338 C198 288, 188 210, 182 154 C168 144, 112 144, 98 154 Z" fill="#FAF8FF" />
        <path d="M124 166 C120 220, 116 286, 114 338 L136 338 C136 284, 136 220, 136 166 Z" fill="#E4E7F5" />
        <path d="M96 156 C108 190, 134 224, 178 248 L186 210 C156 190, 128 164, 112 148 Z" fill="#8E0026" />
        <path d="M96 156 C108 190, 134 224, 178 248" stroke="#F4C430" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M98 158 C74 176, 58 202, 54 222 C60 228, 72 226, 78 216 C86 202, 96 186, 108 176 Z" fill="#FAF8FF" />
        <circle cx="58" cy="224" r="9" fill="#F2C6A0" />
        <path d="M182 158 C206 176, 222 202, 226 222 C220 228, 208 226, 202 216 C194 202, 184 186, 172 176 Z" fill="#FAF8FF" />
        <circle cx="222" cy="224" r="9" fill="#F2C6A0" />
      </g>
      <g id="jesus-head" ref={(el) => { headRef.current = el; }}>
        <path d="M106 86 C100 112, 98 140, 106 156 C114 152, 120 144, 122 132 L158 132 C160 144, 166 152, 174 156 C182 140, 180 112, 174 86 C168 62, 112 62, 106 86 Z" fill="#4A2C1D" />
        <rect x="130" y="128" width="20" height="22" rx="8" fill="#E8B892" />
        <ellipse cx="140" cy="100" rx="25" ry="31" fill="#F5CBA7" />
        <path d="M116 106 C116 126, 127 138, 140 138 C153 138, 164 126, 164 106 C160 114, 150 118, 140 118 C130 118, 120 114, 116 106 Z" fill="#5A3825" />
        <path d="M128 112 Q140 107 152 112" stroke="#4A2C1D" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M133 119 Q140 124 147 119" stroke="#8E4A36" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M122 88 Q129 85 135 88" stroke="#4A2C1D" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M145 88 Q151 85 158 88" stroke="#4A2C1D" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <ellipse cx="129" cy="96" rx="5.5" ry="4" fill="#FAF8FF" />
        <ellipse cx="151" cy="96" rx="5.5" ry="4" fill="#FAF8FF" />
        <g id="jesus-pupils" ref={(el) => { pupilsRef.current = el; }}>
          <circle cx="129" cy="96" r="2.7" fill="#2C1B12" />
          <circle cx="130" cy="95" r="0.9" fill="#FFFFFF" />
          <circle cx="151" cy="96" r="2.7" fill="#2C1B12" />
          <circle cx="152" cy="95" r="0.9" fill="#FFFFFF" />
        </g>
        <path d="M114 88 C118 68, 134 64, 140 70 C146 64, 162 68, 166 88 C156 76, 146 74, 140 78 C134 74, 124 76, 114 88 Z" fill="#5A3825" />
      </g>
    </svg>
  );
}

export function PresenceAct({ firstName, fullName, onNavigate }: { firstName: string; fullName: string } & Nav) {
  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const verseRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const pupilsRef = useRef<SVGGElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const raf = useRef<number>(0);
  const startRef = useRef(0);

  const begin = () => {
    startRef.current = performance.now();
    const tick = () => {
      const p = Math.min(1, (performance.now() - startRef.current) / 1400);
      setProgress(p);
      if (p >= 1) { setRevealed(true); return; }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };
  const cancel = () => { cancelAnimationFrame(raf.current); if (!revealed) setProgress(0); };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  /* Jesus' Christmas message: ONE specific verse per person, chosen deterministically from their full name. */
  const verse = useMemo(() => {
    const key = fullName.trim().toLowerCase();
    let hash = 0;
    for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
    return jesusVerses[hash % jesusVerses.length];
  }, [fullName]);
  useEffect(() => {
    if (revealed && verseRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(verseRef.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .7, ease: "power3.out" });
    }
  }, [revealed]);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width - .5;
    const dy = (e.clientY - r.top) / r.height - .5;
    if (pupilsRef.current) gsap.to(pupilsRef.current, { x: dx * 5, y: dy * 3.5, duration: .3, ease: "power2.out" });
    if (headRef.current) gsap.to(headRef.current, { x: dx * 6, y: dy * 4, duration: .6, ease: "power3.out" });
  };

  return (
    <Shell id="act-5" bg="linear-gradient(160deg,#FFF3D6 0%,#FAF8FF 50%,#E7ECFF 100%)">
      <div className="grid md:grid-cols-[320px_1fr] xl:grid-cols-[380px_1fr] gap-10 items-center">
        <div data-enter ref={panelRef} onMouseMove={onMove} className="relative squircle overflow-hidden bg-gradient-to-b from-[#2151DA] to-cobalt w-full max-w-[380px] mx-auto shadow-theater px-6 pt-8 pb-16">
          <span className="absolute top-4 left-1/2 -translate-x-1/2 text-gold text-3xl" aria-hidden>✦</span>
          <JesusFigure headRef={headRef} pupilsRef={pupilsRef} />
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white text-cobalt font-mono text-[10px] sm:text-xs tracking-[.2em] px-4 py-2 shadow">MOVE MOUSE · EYES FOLLOW</span>
        </div>
        <div>
          <p data-enter className="font-mono text-xs sm:text-sm tracking-[.18em] uppercase text-cobalt mb-4">Act V · Sacred Presence &amp; Blessing</p>
          <h2 data-enter className="font-display text-4xl sm:text-6xl leading-[1.05] text-cobalt-deep">
            Peace Be With You, <span className="text-cobalt">{firstName}</span>
          </h2>
          <p data-enter className="mt-5 text-lg text-cobalt-deep/70 leading-relaxed max-w-xl">
            Move your cursor across the stage — His gaze gently follows you with warmth and grace. Press and hold the button below to awaken a full Christmas Eve blessing for you, {firstName}.
          </p>
          <div data-enter className="mt-8">
            <button
              onPointerDown={begin} onPointerUp={cancel} onPointerLeave={cancel}
              aria-label={`Press and hold for a Christmas Eve blessing for ${firstName}`}
              className="relative overflow-hidden rounded-full bg-gradient-to-b from-[#B45500] to-tangerine-deep text-white font-extrabold text-lg px-9 py-4 min-h-[56px] shadow-warm select-none touch-none active:scale-[.98] transition"
            >
              <span className="absolute inset-y-0 left-0 bg-white/25" style={{ width: `${progress * 100}%` }} aria-hidden />
              <span className="relative">{revealed ? "🙏 Amen, Blessing Received" : "🤲 Press & Hold for Blessing"}</span>
            </button>
          </div>
          <div aria-live="polite" className="mt-6 max-w-xl">
            {revealed ? (
              <>
                <p className="font-display text-2xl sm:text-3xl text-cobalt leading-snug">
                  “{firstName}, may the peace of Christmas Eve walk with you into 2027 — present in every room, every kindness, every quiet morning.”
                </p>

                {/* A Christmas message from Jesus — this person's one verse, from data/jesus-verses.json */}
                <div className="squircle bg-gradient-to-br from-[#EEF0FF] to-white border border-cobalt/15 p-6 sm:p-7 mt-6 shadow-theater">
                  <p className="font-mono text-[11px] tracking-[.25em] uppercase text-tangerine-deep">
                    ✦ Jesus' Christmas Message for {firstName}
                  </p>
                  <div ref={verseRef} className="mt-4">
                    <p className="font-display text-2xl sm:text-[28px] leading-snug text-cobalt-deep">“{verse.text}”</p>
                    <p className="mt-3 font-extrabold text-cobalt">
                      — Jesus <span className="text-ruby font-mono text-sm tracking-widest">· {verse.reference}</span>
                    </p>
                    <p className="mt-1 text-sm font-semibold text-cobalt-deep/55">{verse.theme} · chosen for {fullName}</p>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-cobalt-deep/55 font-semibold min-h-[84px]">Hold the button for a moment… something sacred is listening.</p>
            )}
          </div>
          <button data-enter onClick={() => onNavigate(0)} className={bluePill}>
            ↺ Replay Full Theater
          </button>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-5 mt-10">
        <RevealCard icon="✦" tile="bg-cobalt" title="Ever-Present Grace" teaser="Click to reveal your sacred promise.">Grace, for {firstName}: not earned, not rushed — simply present, like candlelight in a window all winter long.</RevealCard>
        <RevealCard icon="🕊" tile="bg-tangerine" title="Bethlehem Peace" teaser="Click to reveal your Christmas Eve peace.">The peace of that first Christmas Eve — unhurried, unafraid — is wished over your home tonight and into the New Year, {firstName}.</RevealCard>
        <RevealCard icon="❤" tile="bg-ruby" title="Abundant Love" teaser="Click to reveal your Merry Christmas wish.">Love in abundance, {firstName}: enough to give away, enough to keep, enough that 2027 has to make room for more.</RevealCard>
      </div>
      <p data-enter className="text-center mt-12 font-mono text-xs tracking-[.3em] uppercase text-cobalt-deep/45">
        Crafted in the Winter Theater · Act V of V · Starring {firstName}
      </p>
    </Shell>
  );
}
