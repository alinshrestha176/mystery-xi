"use client";

import React, { useState, useMemo, useEffect, useRef, useCallback } from "react";
import {
  PLAYERS,
  NATIONALITY_FLAGS,
  ComparisonResult,
  Player,
  dailySeed,
  todayString,
  pickDailyPlayer,
  compareGuess,
  buildEmojiGrid,
} from "@/lib/players";

const MAX_GUESSES = 15;
const GAME_KEY = () => `mystery-xi-game-${todayString()}`;
const STREAK_KEY = "mystery-xi-streak";

interface StreakData {
  currentStreak: number;
  maxStreak: number;
  totalPlayed: number;
  totalWon: number;
  lastPlayedDate: string;
}

function loadStreak(): StreakData {
  try {
    const raw = localStorage.getItem(STREAK_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { currentStreak: 0, maxStreak: 0, totalPlayed: 0, totalWon: 0, lastPlayedDate: "" };
}

function saveStreak(data: StreakData) {
  try {
    localStorage.setItem(STREAK_KEY, JSON.stringify(data));
  } catch {}
}

function updateStreakOnGameEnd(won: boolean): StreakData {
  const today = todayString();
  const streak = loadStreak();
  if (streak.lastPlayedDate === today) return streak; // already recorded

  const yesterday = (() => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  })();

  const newStreak = won
    ? streak.lastPlayedDate === yesterday
      ? streak.currentStreak + 1
      : 1
    : 0;

  const updated: StreakData = {
    currentStreak: newStreak,
    maxStreak: Math.max(streak.maxStreak, newStreak),
    totalPlayed: streak.totalPlayed + 1,
    totalWon: streak.totalWon + (won ? 1 : 0),
    lastPlayedDate: today,
  };
  saveStreak(updated);
  return updated;
}

/* ── Cells ──────────────────────────────────────────────── */

function PlayerCell({ c }: { c: ComparisonResult }) {
  const correct = c.name.correct;
  const teammate = c.teammate;
  return (
    <div
      style={{
        background: correct ? "var(--match)" : teammate ? "var(--teammate)" : "var(--cell-bg)",
        border: `1px solid ${correct ? "var(--match)" : teammate ? "var(--teammate-border)" : "var(--cell-border)"}`,
        padding: "12px 14px",
        fontFamily: "var(--display)",
        fontSize: 14,
        fontWeight: 700,
        letterSpacing: "0.02em",
        color: correct ? "#000" : teammate ? "var(--teammate-text)" : "var(--ink)",
        textTransform: "uppercase",
        height: 56,
        display: "flex",
        alignItems: "center",
        boxSizing: "border-box",
        overflow: "hidden",
        whiteSpace: "nowrap",
        position: "relative",
      }}
      title={teammate && !correct ? "Teammate of the answer" : ""}
    >
      <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{c.name.value}</span>
      {teammate && !correct && (
        <span style={{ position: "absolute", top: 2, right: 4, fontSize: 8, letterSpacing: "0.15em", color: "var(--teammate-text)", opacity: 0.8 }}>★</span>
      )}
    </div>
  );
}

function FlagCell({ c }: { c: ComparisonResult["nationality"] }) {
  return (
    <div
      style={{
        background: c.correct ? "var(--match)" : "var(--cell-bg)",
        border: `1px solid ${c.correct ? "var(--match)" : "var(--cell-border)"}`,
        height: 56, display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 24, boxSizing: "border-box",
      }}
      title={c.value}
    >
      {c.flag}
    </div>
  );
}

function PosCell({ c }: { c: ComparisonResult["position"] }) {
  return (
    <div
      style={{
        background: c.correct ? "var(--match)" : "var(--cell-bg)",
        border: `1px solid ${c.correct ? "var(--match)" : "var(--cell-border)"}`,
        height: 56, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "var(--display)", fontSize: 16, fontWeight: 800, letterSpacing: "0.05em",
        color: c.correct ? "#000" : "var(--ink)", boxSizing: "border-box",
      }}
    >
      {c.value}
    </div>
  );
}

function NumCell({ c }: { c: ComparisonResult["age"] | ComparisonResult["trophies"] }) {
  const bg = c.correct ? "var(--match)" : c.close ? "var(--close)" : "var(--cell-bg)";
  const border = c.correct ? "var(--match)" : c.close ? "var(--close-border)" : "var(--cell-border)";
  const color = c.correct ? "#000" : c.close ? "var(--close-text)" : "var(--ink)";
  return (
    <div
      style={{
        background: bg, border: `1px solid ${border}`, height: 56,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "var(--display)", fontSize: 18, fontWeight: 800,
        color, position: "relative", boxSizing: "border-box",
      }}
    >
      {c.value}
      {c.direction && (
        <span style={{ position: "absolute", right: 4, top: "50%", transform: "translateY(-50%)", fontSize: 12, color, opacity: 0.85 }}>
          {c.direction === "up" ? "▲" : "▼"}
        </span>
      )}
    </div>
  );
}

function ClubCell({ c }: { c: ComparisonResult["clubs"] }) {
  return (
    <div
      style={{
        background: c.allMatch ? "var(--match)" : "var(--cell-bg)",
        border: `1px solid ${c.allMatch ? "var(--match)" : "var(--cell-border)"}`,
        padding: "8px 10px", height: 56, display: "flex", alignItems: "center",
        flexWrap: "wrap", gap: 3, overflow: "hidden", boxSizing: "border-box",
      }}
    >
      {c.value.map((club, i) => {
        const isShared = c.shared.includes(club);
        return (
          <span
            key={i}
            style={{
              fontFamily: "var(--display)", fontSize: 9, fontWeight: 700,
              letterSpacing: "0.04em", padding: "2px 5px",
              background: isShared ? "var(--match-strong)" : "rgba(255,255,255,0.05)",
              color: isShared ? "#000" : "var(--ink-mid)",
              border: `1px solid ${isShared ? "var(--match)" : "rgba(255,255,255,0.1)"}`,
              textTransform: "uppercase", whiteSpace: "nowrap",
            }}
          >
            {club}
          </span>
        );
      })}
    </div>
  );
}

/* ── Guess Row ──────────────────────────────────────────── */

const GRID = "minmax(140px, 1.6fr) 56px 56px 60px 60px minmax(180px, 2.4fr)";

function HeaderRow() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: GRID, gap: 4, marginBottom: 8, fontFamily: "var(--display)", fontSize: 10, letterSpacing: "0.25em", color: "var(--ink-mid)", fontWeight: 700 }}>
      {["PLAYER", "NAT", "POS", "AGE", "TRPH", "CLUBS"].map((h) => (
        <div key={h} style={{ padding: "4px 8px", textAlign: h === "PLAYER" || h === "CLUBS" ? "left" : "center" }}>{h}</div>
      ))}
    </div>
  );
}

function GuessRow({ comparison, isLatest }: { comparison: ComparisonResult; isLatest: boolean }) {
  const cells = [
    <PlayerCell key="p" c={comparison} />,
    <FlagCell key="f" c={comparison.nationality} />,
    <PosCell key="pos" c={comparison.position} />,
    <NumCell key="age" c={comparison.age} />,
    <NumCell key="trph" c={comparison.trophies} />,
    <ClubCell key="cl" c={comparison.clubs} />,
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: GRID, gap: 4, marginBottom: 4, animation: isLatest ? "rowReveal 0.6s ease-out" : "none" }}>
      {cells.map((cell, i) => (
        <div key={i} style={{ animation: isLatest ? `cellFlip 0.5s ease-out ${i * 0.12}s both` : "none", transformStyle: "preserve-3d" }}>
          {cell}
        </div>
      ))}
    </div>
  );
}

/* ── Input ──────────────────────────────────────────────── */

function GuessInput({ onGuess, disabled, alreadyGuessed }: { onGuess: (p: Player) => void; disabled: boolean; alreadyGuessed: Set<string> }) {
  const [value, setValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const matches = useMemo(() => {
    if (!value.trim()) return [];
    const q = value.toLowerCase();
    return PLAYERS.filter((p) => p.name.toLowerCase().includes(q) && !alreadyGuessed.has(p.name)).slice(0, 6);
  }, [value, alreadyGuessed]);

  useEffect(() => { setHighlightIdx(0); }, [value]);

  const submit = useCallback((player: Player) => {
    onGuess(player);
    setValue("");
    setShowSuggestions(false);
  }, [onGuess]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (!matches.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setHighlightIdx((i) => Math.min(i + 1, matches.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setHighlightIdx((i) => Math.max(i - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); submit(matches[highlightIdx]); }
    else if (e.key === "Escape") { setShowSuggestions(false); }
  };

  return (
    <div style={{ position: "relative", marginBottom: 16 }}>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => { setValue(e.target.value); setShowSuggestions(true); }}
        onFocus={() => setShowSuggestions(true)}
        onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
        onKeyDown={handleKey}
        disabled={disabled}
        placeholder={disabled ? "GAME OVER" : "ENTER PLAYER NAME..."}
        style={{
          width: "100%", fontFamily: "var(--display)", fontSize: 16, fontWeight: 700,
          letterSpacing: "0.06em", padding: "16px 20px", background: "var(--surface)",
          border: "2px solid var(--cell-border)", color: "var(--ink)", textTransform: "uppercase",
          outline: "none", boxSizing: "border-box", opacity: disabled ? 0.4 : 1,
        }}
      />
      {showSuggestions && matches.length > 0 && (
        <div style={{ position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0, background: "var(--surface-deep)", border: "1px solid var(--cell-border)", zIndex: 10, maxHeight: 280, overflowY: "auto", boxShadow: "0 8px 24px rgba(0,0,0,0.5)" }}>
          {matches.map((p, i) => (
            <div
              key={p.name}
              onMouseDown={() => submit(p)}
              onMouseEnter={() => setHighlightIdx(i)}
              style={{
                padding: "10px 16px", fontFamily: "var(--display)", fontSize: 13, fontWeight: 600,
                letterSpacing: "0.04em", textTransform: "uppercase", cursor: "pointer",
                background: i === highlightIdx ? "var(--accent)" : "transparent",
                color: i === highlightIdx ? "#000" : "var(--ink)",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <span>{p.name}</span>
              <span style={{ fontSize: 11, opacity: 0.6 }}>{NATIONALITY_FLAGS[p.nationality]} {p.position}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Result Banner ──────────────────────────────────────── */

function ResultBanner({ won, target, attempts, onCopy }: { won: boolean; target: Player; attempts: number; onCopy: () => void }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopy();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <div
        style={{
          background: won ? "var(--match)" : "var(--miss)", color: won ? "#000" : "#fff",
          padding: "20px 24px", textAlign: "center", fontFamily: "var(--display)",
          position: "relative", overflow: "hidden", animation: "bannerSlide 0.5s ease-out",
        }}
      >
        <div style={{ fontSize: 11, letterSpacing: "0.4em", fontWeight: 700, opacity: 0.7, marginBottom: 4 }}>
          {won ? "✓ CORRECT" : "✗ NO MORE GUESSES"}
        </div>
        <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: "0.04em", textTransform: "uppercase" }}>
          {target.name}
        </div>
        <div style={{ fontSize: 11, letterSpacing: "0.2em", opacity: 0.7, marginTop: 6 }}>
          {won ? `solved in ${attempts} ${attempts === 1 ? "guess" : "guesses"}` : "come back tomorrow"}
        </div>
      </div>

      <button
        onClick={handleCopy}
        style={{
          width: "100%", marginTop: 8, padding: "14px 20px",
          background: copied ? "var(--match)" : "var(--surface)",
          border: `2px solid ${copied ? "var(--match)" : "var(--cell-border)"}`,
          color: copied ? "#000" : "var(--ink)", fontFamily: "var(--display)",
          fontSize: 16, fontWeight: 700, letterSpacing: "0.12em",
          cursor: "pointer", textTransform: "uppercase",
          transition: "all 0.2s ease",
        }}
      >
        {copied ? "✓ COPIED!" : "⬜ COPY RESULT"}
      </button>
    </div>
  );
}

/* ── Streak Bar ─────────────────────────────────────────── */

function StreakBar({ streak }: { streak: StreakData }) {
  return (
    <div style={{
      display: "flex", gap: 16, marginBottom: 20, padding: "12px 16px",
      background: "var(--surface)", border: "1px solid var(--cell-border)",
      fontFamily: "var(--body)", flexWrap: "wrap",
    }}>
      {[
        { label: "STREAK", value: streak.currentStreak },
        { label: "BEST", value: streak.maxStreak },
        { label: "PLAYED", value: streak.totalPlayed },
        { label: "WON", value: streak.totalWon },
      ].map(({ label, value }) => (
        <div key={label} style={{ textAlign: "center", minWidth: 50 }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: "var(--accent)", fontFamily: "var(--display)" }}>{value}</div>
          <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "var(--ink-mid)", fontWeight: 700 }}>{label}</div>
        </div>
      ))}
    </div>
  );
}

/* ── Chip ───────────────────────────────────────────────── */

function Chip({ color, textColor, children }: { color: string; textColor: string; children: React.ReactNode }) {
  return (
    <span style={{
      display: "inline-block", padding: "3px 10px", background: color, color: textColor,
      fontSize: 10, letterSpacing: "0.15em", fontWeight: 700, fontFamily: "var(--body)",
    }}>
      {children}
    </span>
  );
}

/* ── Main Game Component ────────────────────────────────── */

export default function MysteryXI() {
  const target = useMemo(() => pickDailyPlayer(), []);
  const seed = useMemo(() => dailySeed(), []);

  const [guesses, setGuesses] = useState<ComparisonResult[]>([]);
  const [showLegend, setShowLegend] = useState(false);
  const [streak, setStreak] = useState<StreakData>({ currentStreak: 0, maxStreak: 0, totalPlayed: 0, totalWon: 0, lastPlayedDate: "" });
  const [hydrated, setHydrated] = useState(false);

  // Load saved game state and streak from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(GAME_KEY());
      if (saved) {
        const parsed = JSON.parse(saved) as ComparisonResult[];
        setGuesses(parsed);
      }
    } catch {}
    setStreak(loadStreak());
    setHydrated(true);
  }, []);

  const guessedNames = useMemo(() => new Set(guesses.map((g) => g.name.value)), [guesses]);
  const won = guesses.some((g) => g.name.correct);
  const lost = !won && guesses.length >= MAX_GUESSES;
  const gameOver = won || lost;

  // Save game state whenever guesses change
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(GAME_KEY(), JSON.stringify(guesses));
    } catch {}
  }, [guesses, hydrated]);

  // Update streak when game ends (only fires once per game)
  const streakUpdatedRef = useRef(false);
  useEffect(() => {
    if (!hydrated || !gameOver || streakUpdatedRef.current) return;
    streakUpdatedRef.current = true;
    const updated = updateStreakOnGameEnd(won);
    setStreak(updated);
  }, [gameOver, won, hydrated]);

  const submitGuess = useCallback((player: Player) => {
    if (gameOver) return;
    setGuesses((g) => [...g, compareGuess(player, target)]);
  }, [gameOver, target]);

  const handleCopy = useCallback(() => {
    const text = buildEmojiGrid(guesses, won, seed);
    navigator.clipboard.writeText(text).catch(() => {
      // fallback for older browsers
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    });
  }, [guesses, won, seed]);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", padding: "24px 16px 80px", fontFamily: "var(--body)" }}>
      <div style={{ maxWidth: 880, margin: "0 auto" }}>

        {/* Header */}
        <header style={{ marginBottom: 28, position: "relative" }}>
          <div style={{ fontFamily: "var(--body)", fontSize: 10, letterSpacing: "0.4em", color: "var(--ink-mid)", marginBottom: 4, fontWeight: 600 }}>
            DAILY · MATCH {seed}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap" }}>
            <h1 style={{ fontFamily: "var(--display)", fontSize: 64, fontWeight: 400, letterSpacing: "0.02em", color: "var(--ink)", margin: 0, lineHeight: 0.9 }}>
              MYSTERY <span style={{ color: "var(--accent)" }}>XI</span>
            </h1>
            <div style={{ fontFamily: "var(--body)", fontSize: 11, letterSpacing: "0.15em", color: "var(--ink-mid)", textAlign: "right" }}>
              <div style={{ fontWeight: 700 }}>{guesses.length} / {MAX_GUESSES}</div>
              <div style={{ fontSize: 9, marginTop: 2 }}>GUESSES</div>
            </div>
          </div>
          <div style={{ fontFamily: "var(--body)", fontSize: 12, color: "var(--ink-mid)", marginTop: 8, letterSpacing: "0.04em" }}>
            guess today's mystery footballer · clues sharpen with every miss
          </div>
        </header>

        {/* Streak */}
        {hydrated && <StreakBar streak={streak} />}

        {/* Legend */}
        <div style={{ marginBottom: 20, padding: "12px 16px", background: "var(--surface)", border: "1px solid var(--cell-border)" }}>
          <button
            onClick={() => setShowLegend((s) => !s)}
            style={{
              background: "none", border: "none", color: "var(--ink-mid)", fontFamily: "var(--body)",
              fontSize: 10, letterSpacing: "0.2em", fontWeight: 700, cursor: "pointer",
              padding: 0, width: "100%", textAlign: "left",
            }}
          >
            {showLegend ? "▼" : "▶"} HOW TO READ THE CLUES
          </button>
          {showLegend && (
            <div style={{ marginTop: 10, fontSize: 11, color: "var(--ink-mid)", lineHeight: 1.7, fontFamily: "var(--body)" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 8 }}>
                <Chip color="var(--match)" textColor="#000">GREEN = exact match</Chip>
                <Chip color="var(--close)" textColor="var(--close-text)">AMBER = within 2 yrs / 3 trophies</Chip>
                <Chip color="var(--teammate)" textColor="var(--teammate-text)">PURPLE ★ = was teammate</Chip>
              </div>
              <div style={{ marginTop: 10 }}>
                <strong style={{ color: "var(--ink)" }}>▲</strong> = answer is HIGHER ·{" "}
                <strong style={{ color: "var(--ink)" }}>▼</strong> = answer is LOWER · highlighted clubs = both played there
              </div>
            </div>
          )}
        </div>

        <GuessInput onGuess={submitGuess} disabled={gameOver} alreadyGuessed={guessedNames} />

        {gameOver && <ResultBanner won={won} target={target} attempts={guesses.length} onCopy={handleCopy} />}

        {/* Guess board */}
        {guesses.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <HeaderRow />
            {[...guesses].reverse().map((g, i) => (
              <GuessRow key={guesses.length - 1 - i} comparison={g} isLatest={i === 0 && !gameOver} />
            ))}
          </div>
        )}

        {guesses.length === 0 && (
          <div style={{ padding: "60px 20px", textAlign: "center", border: "1px dashed var(--cell-border)", color: "var(--ink-mid)", fontFamily: "var(--body)", fontSize: 12, letterSpacing: "0.15em" }}>
            ENTER ANY PLAYER TO BEGIN
          </div>
        )}

        <footer style={{ marginTop: 40, paddingTop: 20, borderTop: "1px solid var(--cell-border)", fontFamily: "var(--body)", fontSize: 10, letterSpacing: "0.25em", color: "var(--ink-mid)", textAlign: "center" }}>
          NEW PLAYER EVERY 24 HOURS · {PLAYERS.length} PLAYERS IN POOL
        </footer>
      </div>
    </div>
  );
}
