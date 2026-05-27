"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronLeft, ChevronRight, Phone, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const PHASES = [
  {
    id: "initial",
    step: "01",
    label: "Početno stanje",
    description: "Vizualni pregled zgrade i identifikacija ključnih parametara",
  },
  {
    id: "heatLoss",
    step: "02",
    label: "Toplinski gubici",
    description: "Analiza toplinskih mostova, prozora, krova i temelja",
  },
  {
    id: "insulation",
    step: "03",
    label: "Izolacija i sustavi",
    description: "Pregled fasade, stolarije, grijanja i ventilacije",
  },
  {
    id: "rating",
    step: "04",
    label: "Energetski razred",
    description: "Izračun energetskog razreda prema važećim propisima",
  },
  {
    id: "certificate",
    step: "05",
    label: "Certifikat",
    description: "Izdavanje službenog energetskog certifikata",
  },
];

const ENERGY_CLASSES = [
  { label: "A+", color: "#1b5e20", width: "100%" },
  { label: "A", color: "#2e7d32", width: "92%" },
  { label: "B", color: "#43a047", width: "84%" },
  { label: "C", color: "#66bb6a", width: "76%" },
  { label: "D", color: "#c0ca33", width: "68%" },
  { label: "E", color: "#f9a825", width: "60%" },
  { label: "F", color: "#ef6c00", width: "52%" },
  { label: "G", color: "#c62828", width: "44%" },
];

const AUTO_PLAY_INTERVAL = 4000;

function BuildingSVG({ activePhase, mode }: { activePhase: number; mode: "mobile" | "desktop" }) {
  const showHeatLoss = mode === "mobile" ? activePhase === 1 : undefined;
  const showInsulation = mode === "mobile" ? activePhase === 2 || activePhase === 3 : undefined;
  const showRating = mode === "mobile" ? activePhase === 3 : undefined;
  const wallFill = mode === "mobile"
    ? activePhase === 1 ? "#e8e0d8" : activePhase >= 2 ? "#e8f5e9" : undefined
    : undefined;

  return (
    <svg viewBox="0 0 400 500" className="w-full h-auto" aria-hidden="true">
      <defs>
        <linearGradient id={`wallGrad-${mode}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#eceff1" />
          <stop offset="100%" stopColor="#cfd8dc" />
        </linearGradient>
        <linearGradient id={`roofGrad-${mode}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#455a64" />
          <stop offset="100%" stopColor="#37474f" />
        </linearGradient>
        <marker id={`heatArrow-${mode}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#ef5350" />
        </marker>
      </defs>

      {/* Ground */}
      <rect x="0" y="430" width="400" height="70" fill="#e8f5e9" />
      <rect x="0" y="430" width="400" height="3" fill="#c8e6c9" />

      {/* Foundation */}
      <rect className="building-foundation" x="60" y="410" width="280" height="25" fill="#78909c" rx="2" />

      {/* Main wall */}
      <rect
        className="building-wall"
        x="75" y="180" width="250" height="230"
        fill={wallFill || `url(#wallGrad-${mode})`} rx="2"
        stroke="#b0bec5" strokeWidth="1"
        style={{ transition: mode === "mobile" ? "fill 0.6s ease" : undefined }}
      />

      {/* Roof */}
      <polygon className="building-roof" points="50,185 200,80 350,185" fill={`url(#roofGrad-${mode})`} />
      <line x1="50" y1="185" x2="350" y2="185" stroke="#37474f" strokeWidth="2" />

      {/* Chimney */}
      <rect x="260" y="100" width="30" height="85" fill="#546e7a" rx="2" />
      <rect x="255" y="95" width="40" height="10" fill="#455a64" rx="2" />

      {/* Windows Row 1 */}
      <g>
        {[105, 175, 245].map((x) => (
          <g key={x}>
            <rect x={x} y="210" width="50" height="60" fill="#b3e5fc" rx="3" stroke="#90a4ae" strokeWidth="1.5" />
            <line x1={x + 25} y1="210" x2={x + 25} y2="270" stroke="#90a4ae" strokeWidth="1" />
            <line x1={x} y1="240" x2={x + 50} y2="240" stroke="#90a4ae" strokeWidth="1" />
          </g>
        ))}
      </g>

      {/* Windows Row 2 */}
      <g>
        {[105, 245].map((x) => (
          <g key={x}>
            <rect x={x} y="300" width="50" height="60" fill="#b3e5fc" rx="3" stroke="#90a4ae" strokeWidth="1.5" />
            <line x1={x + 25} y1="300" x2={x + 25} y2="360" stroke="#90a4ae" strokeWidth="1" />
            <line x1={x} y1="330" x2={x + 50} y2="330" stroke="#90a4ae" strokeWidth="1" />
          </g>
        ))}
      </g>

      {/* Door */}
      <rect x="180" y="340" width="40" height="70" fill="#5d4037" rx="3" stroke="#4e342e" strokeWidth="1.5" />
      <circle cx="212" cy="378" r="3" fill="#ffb300" />

      {/* Phase 2: Heat loss */}
      <g
        className="heat-loss-layer"
        style={{
          opacity: showHeatLoss === undefined ? 0 : showHeatLoss ? 1 : 0,
          transition: mode === "mobile" ? "opacity 0.6s ease" : undefined,
        }}
      >
        {/* Roof */}
        {[150, 200, 250].map((x) => (
          <line key={x} x1={x} y1={x === 200 ? 115 : 130} x2={x} y2={x === 200 ? 40 : 60}
            stroke="#ef5350" strokeWidth="2.5" markerEnd={`url(#heatArrow-${mode})`} strokeDasharray="6,4" />
        ))}
        {/* Walls */}
        <line x1="75" y1="250" x2="30" y2="250" stroke="#ef5350" strokeWidth="2.5" markerEnd={`url(#heatArrow-${mode})`} strokeDasharray="6,4" />
        <line x1="75" y1="350" x2="30" y2="350" stroke="#ef5350" strokeWidth="2.5" markerEnd={`url(#heatArrow-${mode})`} strokeDasharray="6,4" />
        <line x1="325" y1="250" x2="370" y2="250" stroke="#ef5350" strokeWidth="2.5" markerEnd={`url(#heatArrow-${mode})`} strokeDasharray="6,4" />
        <line x1="325" y1="350" x2="370" y2="350" stroke="#ef5350" strokeWidth="2.5" markerEnd={`url(#heatArrow-${mode})`} strokeDasharray="6,4" />
        {/* Window heat */}
        {[130, 200, 270].map((x) => (
          <line key={x} x1={x} y1="210" x2={x} y2="185" stroke="#ff7043" strokeWidth="2" markerEnd={`url(#heatArrow-${mode})`} strokeDasharray="4,3" />
        ))}
        {/* Foundation */}
        <line x1="150" y1="435" x2="150" y2="470" stroke="#ef5350" strokeWidth="2" markerEnd={`url(#heatArrow-${mode})`} strokeDasharray="6,4" />
        <line x1="250" y1="435" x2="250" y2="470" stroke="#ef5350" strokeWidth="2" markerEnd={`url(#heatArrow-${mode})`} strokeDasharray="6,4" />
        {/* Glow */}
        {[103, 173, 243].map((x) => (
          <rect key={x} x={x} y="208" width="54" height="64" fill="#ef5350" opacity="0.15" rx="3" />
        ))}
        {/* Labels */}
        <text x="20" y="235" fill="#c62828" fontSize="10" fontWeight="600">30%</text>
        <text x="170" y="55" fill="#c62828" fontSize="10" fontWeight="600">25%</text>
        <text x="360" y="235" fill="#c62828" fontSize="10" fontWeight="600">20%</text>
        <text x="170" y="485" fill="#c62828" fontSize="10" fontWeight="600">10%</text>
        <text x="130" y="200" fill="#c62828" fontSize="9" fontWeight="600">15%</text>
      </g>

      {/* Phase 3: Insulation */}
      <g
        className="insulation-layer"
        style={{
          opacity: showInsulation === undefined ? 0 : showInsulation ? (activePhase === 3 ? 0.3 : 1) : 0,
          transition: mode === "mobile" ? "opacity 0.6s ease" : undefined,
        }}
      >
        <rect x="65" y="185" width="14" height="225" fill="#66bb6a" opacity="0.4" rx="2" />
        <line x1="72" y1="190" x2="72" y2="405" stroke="#43a047" strokeWidth="1" strokeDasharray="4,8" />
        <rect x="321" y="185" width="14" height="225" fill="#66bb6a" opacity="0.4" rx="2" />
        <line x1="328" y1="190" x2="328" y2="405" stroke="#43a047" strokeWidth="1" strokeDasharray="4,8" />
        <polygon points="55,185 200,85 345,185" fill="none" stroke="#66bb6a" strokeWidth="8" opacity="0.5" />
        <rect x="55" y="405" width="290" height="8" fill="#66bb6a" opacity="0.4" rx="2" />
        {[103, 173, 243].map((x) => (
          <rect key={x} x={x} y="208" width="54" height="64" fill="none" stroke="#2e7d32" strokeWidth="2.5" rx="3" />
        ))}
        {[103, 243].map((x) => (
          <rect key={`r2-${x}`} x={x} y="298" width="54" height="64" fill="none" stroke="#2e7d32" strokeWidth="2.5" rx="3" />
        ))}
        <g><rect x="5" y="275" width="50" height="22" fill="white" rx="4" stroke="#43a047" strokeWidth="1" /><text x="30" y="290" fill="#2e7d32" fontSize="9" fontWeight="600" textAnchor="middle">Fasada</text></g>
        <g><rect x="160" y="60" width="80" height="22" fill="white" rx="4" stroke="#43a047" strokeWidth="1" /><text x="200" y="75" fill="#2e7d32" fontSize="9" fontWeight="600" textAnchor="middle">Krov izolacija</text></g>
        <g><rect x="345" y="275" width="55" height="22" fill="white" rx="4" stroke="#43a047" strokeWidth="1" /><text x="372" y="290" fill="#2e7d32" fontSize="9" fontWeight="600" textAnchor="middle">Stolarija</text></g>
        <g><rect x="150" y="450" width="100" height="22" fill="white" rx="4" stroke="#43a047" strokeWidth="1" /><text x="200" y="465" fill="#2e7d32" fontSize="9" fontWeight="600" textAnchor="middle">Pod izolacija</text></g>
      </g>

      {/* Phase 4: Rating */}
      <g
        className="rating-layer"
        style={{
          opacity: showRating === undefined ? 0 : showRating ? 1 : 0,
          transition: mode === "mobile" ? "opacity 0.6s ease" : undefined,
        }}
      >
        <rect x="55" y="170" width="290" height="250" fill="none" stroke="#43a047" strokeWidth="3" rx="8" opacity="0.6" />
        <g transform="translate(155, 255)">
          <circle cx="45" cy="45" r="50" fill="white" stroke="#2e7d32" strokeWidth="3" />
          <text x="45" y="35" textAnchor="middle" fill="#1b5e20" fontSize="16" fontWeight="700">A+</text>
          <text x="45" y="55" textAnchor="middle" fill="#43a047" fontSize="10" fontWeight="500">Razred</text>
          <text x="45" y="72" textAnchor="middle" fill="#66bb6a" fontSize="9">≤ 15 kWh/m²</text>
        </g>
        {[[90, 195], [310, 195], [90, 395], [310, 395]].map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x}, ${y})`}>
            <circle r="10" fill="#e8f5e9" stroke="#43a047" strokeWidth="1.5" />
            <path d="M-4,0 L-1,3 L5,-3" fill="none" stroke="#2e7d32" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function EnergyScale({ visible, className }: { visible: boolean; className?: string }) {
  return (
    <div className={`w-full max-w-xs space-y-1.5 ${className || ""}`}>
      {ENERGY_CLASSES.map((cls, i) => (
        <div key={cls.label} className="flex items-center gap-2">
          <span className="text-xs font-semibold w-6 text-right text-muted-foreground">{cls.label}</span>
          <div className="flex-1 h-5 bg-muted/50 rounded-sm overflow-hidden">
            <div
              className="h-full rounded-sm transition-all duration-700"
              style={{
                width: visible ? cls.width : "0%",
                backgroundColor: cls.color,
                transitionDelay: `${i * 80}ms`,
              }}
            />
          </div>
        </div>
      ))}
      <div className="flex items-center gap-2 mt-3 pt-2 border-t border-border">
        <span className="text-xs font-bold w-6 text-right text-accent">B</span>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <div className="h-6 rounded-sm bg-accent/20 border-2 border-accent flex items-center px-2" style={{ width: "84%" }}>
              <span className="text-xs font-bold text-accent">Vaša zgrada</span>
            </div>
            <ArrowRight className="size-4 text-accent shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
}

function CertificateCard({ className }: { className?: string }) {
  return (
    <div className={`bg-card border border-border rounded-xl p-5 shadow-lg max-w-sm w-full ${className || ""}`}>
      <div className="flex items-start gap-3 mb-4">
        <div className="size-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="size-5 text-accent" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <path d="M9 15l2 2 4-4" />
          </svg>
        </div>
        <div>
          <h3 className="font-semibold text-foreground text-sm">Energetski certifikat</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Službeni dokument prema zakonskoj regulativi</p>
        </div>
      </div>
      <div className="space-y-2 mb-5">
        {[
          ["Energetski razred", "B", true],
          ["Potrebna energija", "67.3 kWh/m²a", false],
          ["CO₂ emisije", "14.2 kg/m²a", false],
          ["Valjanost", "10 godina", false],
        ].map(([label, value, isAccent]) => (
          <div key={label as string} className="flex justify-between text-xs">
            <span className="text-muted-foreground">{label}</span>
            <span className={`font-semibold ${isAccent ? "text-accent" : ""}`}>{value}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2.5">
        <Button
          size="lg"
          className="bg-accent text-accent-foreground hover:bg-accent/90 cursor-pointer w-full"
          onClick={() => document.getElementById("kontakt")?.scrollIntoView({ behavior: "instant" })}
        >
          <Phone className="size-4 mr-1.5" />
          Zatražite certifikat
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="cursor-pointer w-full"
          onClick={() => document.getElementById("usluge")?.scrollIntoView({ behavior: "instant" })}
        >
          Više informacija
        </Button>
      </div>
    </div>
  );
}

/* ─── MOBILE CAROUSEL ─── */

function MobileCarousel() {
  const [activePhase, setActivePhase] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const touchStartX = useRef(0);
  const touchDeltaX = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((index: number) => {
    setActivePhase(Math.max(0, Math.min(PHASES.length - 1, index)));
  }, []);

  const next = useCallback(() => {
    setActivePhase((p) => (p + 1) % PHASES.length);
  }, []);

  const prev = useCallback(() => {
    setActivePhase((p) => (p - 1 + PHASES.length) % PHASES.length);
  }, []);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(next, AUTO_PLAY_INTERVAL);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, next]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  };

  const handleTouchEnd = () => {
    const threshold = 50;
    if (touchDeltaX.current < -threshold) {
      next();
      setIsPlaying(false);
    } else if (touchDeltaX.current > threshold) {
      prev();
      setIsPlaying(false);
    }
  };

  const phase = PHASES[activePhase];

  return (
    <section className="py-10 bg-surface">
      <div className="max-w-lg mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium rounded-full bg-accent/10 text-accent border border-accent/20 mb-3">
            Proces certificiranja
          </span>
          <h2 className="text-2xl font-bold text-foreground">
            Kako nastaje energetski certifikat?
          </h2>
        </div>

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2 mb-4">
          {PHASES.map((p, i) => (
            <button
              key={p.id}
              onClick={() => { goTo(i); setIsPlaying(false); }}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === activePhase ? "w-8 bg-accent" : "w-2 bg-muted-foreground/30"
              }`}
              aria-label={`Korak ${p.step}`}
            />
          ))}
        </div>

        {/* Phase label — fixed height to prevent layout shift */}
        <div className="text-center mb-4 min-h-[6.5rem]">
          <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-md bg-accent text-accent-foreground mb-1.5">
            {phase.step}
          </span>
          <h3 className="text-base font-semibold text-foreground">{phase.label}</h3>
          <p className="text-sm text-muted-foreground mt-0.5">{phase.description}</p>
        </div>

        {/* Building with swipe + arrows */}
        <div className="relative">
          {/* Left arrow */}
          <button
            onClick={() => { prev(); setIsPlaying(false); }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-10 size-10 rounded-full bg-card border border-border shadow-md flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
            aria-label="Prethodni korak"
          >
            <ChevronLeft className="size-5 text-foreground" />
          </button>

          {/* Right arrow */}
          <button
            onClick={() => { next(); setIsPlaying(false); }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-10 size-10 rounded-full bg-card border border-border shadow-md flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
            aria-label="Sljedeći korak"
          >
            <ChevronRight className="size-5 text-foreground" />
          </button>

          {/* Building */}
          <div
            className="mx-8"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <BuildingSVG activePhase={activePhase} mode="mobile" />
          </div>
        </div>

        {/* Auto-play toggle */}
        <div className="flex justify-center mt-3">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer px-3 py-1.5 rounded-full bg-muted/50"
            aria-label={isPlaying ? "Pauziraj" : "Pokreni"}
          >
            {isPlaying ? <Pause className="size-3" /> : <Play className="size-3" />}
            {isPlaying ? "Pauziraj" : "Pokreni"}
          </button>
        </div>

        {/* Fixed-height container for CertificateCard — prevents layout shift */}
        <div className="h-[21rem] mt-4">
          <div
            className="flex justify-center transition-opacity duration-500"
            style={{ opacity: activePhase === 4 ? 1 : 0, pointerEvents: activePhase === 4 ? "auto" : "none" }}
          >
            <CertificateCard />
          </div>
        </div>

      </div>
    </section>
  );
}

/* ─── DESKTOP SCROLLYTELLING ─── */

function DesktopScrollytelling() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [activePhase, setActivePhase] = useState(0);
  const [ratingVisible, setRatingVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const trigger = triggerRef.current;
    if (!section || !trigger) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trigger,
          start: "top top",
          end: "+=400%",
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.12) {
              setActivePhase(0);
              setRatingVisible(false);
            } else if (p < 0.35) {
              setActivePhase(1);
              setRatingVisible(false);
            } else if (p < 0.55) {
              setActivePhase(2);
              setRatingVisible(false);
            } else if (p < 0.78) {
              setActivePhase(3);
              setRatingVisible(true);
            } else {
              setActivePhase(4);
              setRatingVisible(true);
            }
          },
        },
      });

      gsap.set(".energy-scale", { opacity: 0, y: 20 });
      gsap.set(".certificate-card", { opacity: 0, y: 30 });

      tl.to({}, { duration: 0.5 })
        .to(".heat-loss-layer", { opacity: 1, duration: 1 })
        .to(".building-wall", { fill: "#e8e0d8", duration: 0.5 }, "<")
        .to(".heat-loss-layer", { opacity: 0, duration: 0.5 }, "+=0.3")
        .to(".insulation-layer", { opacity: 1, duration: 1 })
        .to(".building-wall", { fill: "#e8f5e9", duration: 0.5 }, "<")
        .to(".insulation-layer", { opacity: 0.3, duration: 0.5 }, "+=0.3")
        .to(".rating-layer", { opacity: 1, duration: 1 })
        .to(".energy-scale", { opacity: 1, y: 0, duration: 0.8 }, "<0.3")
        .to(".rating-layer", { opacity: 0.2, duration: 0.5 }, "+=0.3")
        .to(".certificate-card", { opacity: 1, y: 0, duration: 1 });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="scrollytelling-section relative bg-surface">
      <div ref={triggerRef} className="min-h-[100svh] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium rounded-full bg-accent/10 text-accent border border-accent/20 mb-3">
              Proces certificiranja
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Kako nastaje energetski certifikat?
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <div className="w-full max-w-[400px]">
                <BuildingSVG activePhase={activePhase} mode="desktop" />
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                {PHASES.map((phase, i) => (
                  <div
                    key={phase.id}
                    className={`flex items-start gap-3 p-3 rounded-lg transition-all duration-500 ${
                      i === activePhase
                        ? "bg-accent/10 border border-accent/20"
                        : i < activePhase
                          ? "opacity-50"
                          : "opacity-30"
                    }`}
                  >
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-md shrink-0 mt-0.5 ${
                        i === activePhase
                          ? "bg-accent text-accent-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {phase.step}
                    </span>
                    <div>
                      <h3 className={`text-sm font-semibold ${i === activePhase ? "text-foreground" : "text-muted-foreground"}`}>
                        {phase.label}
                      </h3>
                      {i === activePhase && (
                        <p className="text-xs text-muted-foreground mt-0.5">{phase.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <EnergyScale
                visible={ratingVisible}
                className="energy-scale"
              />

              <CertificateCard className="certificate-card" />
            </div>
          </div>

          {activePhase === 0 && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
              <span className="text-xs font-medium">Scrollaj za analizu</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10 4v12M4 12l6 6 6-6" />
              </svg>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── MAIN EXPORT ─── */

export function Scrollytelling() {
  const [isMobile, setIsMobile] = useState(false);
  const prefersReducedMotion = typeof window !== "undefined"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  if (prefersReducedMotion) {
    return (
      <section className="py-16 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium rounded-full bg-accent/10 text-accent border border-accent/20 mb-4">
              Proces certificiranja
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Kako nastaje energetski certifikat?
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PHASES.map((phase) => (
              <div key={phase.id} className="bg-card border border-border rounded-xl p-6">
                <span className="text-accent font-bold text-lg">{phase.step}</span>
                <h3 className="font-semibold text-foreground mt-2">{phase.label}</h3>
                <p className="text-sm text-muted-foreground mt-1">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return isMobile ? <MobileCarousel /> : <DesktopScrollytelling />;
}
