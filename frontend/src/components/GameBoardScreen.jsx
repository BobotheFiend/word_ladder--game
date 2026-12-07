import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RotateCcw } from "lucide-react";
import {
    clearError,
    clearSavedSession,
    submitGuess,
} from "../store/slices/gameSlice";
import { useCountdownTimer } from "../hooks/useCountdownTimer";
import WordHistoryPanel from "./WordHistoryPanel";

export default function GameBoardScreen() {
    const dispatch = useDispatch();
    const {
        sessionId,
        mode,
        status,
        currentWord,
        targetWord,
        pathHistory,
        movesUsed,
        movesRemaining,
        timeRemainingSeconds,
        message,
        error,
        loading,
    } = useSelector((state) => state.game);

    const wordLen = currentWord.length || 4;
    const baseLetters = currentWord.split("");

    const [tiles, setTiles] = useState(baseLetters);
    const [editedIndex, setEditedIndex] = useState(null); // Tracks which single slot was modified
    const [feedbackState, setFeedbackState] = useState("idle"); // "idle" | "valid" | "invalid"
    const inputRefs = useRef([]);

    const isPlaying = status === "in_progress";
    const { formatted: formattedClock } = useCountdownTimer(
        timeRemainingSeconds,
        isPlaying && mode === "time_attack"
    );

    // Sync tiles whenever currentWord updates from backend
    useEffect(() => {
        setTiles(currentWord.split(""));
        setEditedIndex(null);
        if (movesUsed > 0) {
            setFeedbackState("valid");
            const timer = setTimeout(() => setFeedbackState("idle"), 750);
            return () => clearTimeout(timer);
        }
    }, [currentWord, movesUsed]);

    // Trigger red glow whenever backend returns an error
    useEffect(() => {
        if (error) {
            setFeedbackState("invalid");
            const timer = setTimeout(() => setFeedbackState("idle"), 1200);
            return () => clearTimeout(timer);
        }
    }, [error]);

    const handleTileChange = (index, rawValue) => {
        if (!isPlaying || loading) return;

        // Enforce strictly ONE edited letter per move
        if (editedIndex !== null && editedIndex !== index) return;

        const clean = rawValue.replace(/[^a-zA-Z]/g, "").slice(-1).toUpperCase();
        const updated = [...tiles];

        if (!clean || clean === baseLetters[index]) {
            // Restored back to original letter -> unlock all tiles
            updated[index] = baseLetters[index];
            setTiles(updated);
            setEditedIndex(null);
        } else {
            updated[index] = clean;
            setTiles(updated);
            setEditedIndex(index);
        }

        if (error) dispatch(clearError());
        if (feedbackState !== "idle") setFeedbackState("idle");
    };

    const handleKeyDown = (index, e) => {
        if (e.key === "ArrowLeft" && index > 0) {
            inputRefs.current[index - 1]?.focus();
        } else if (e.key === "ArrowRight" && index < wordLen - 1) {
            inputRefs.current[index + 1]?.focus();
        } else if (e.key === "Backspace" && editedIndex === index) {
            e.preventDefault();
            resetTurn();
        } else if (e.key === "Enter") {
            handleSubmit(e);
        }
    };

    const resetTurn = () => {
        setTiles(currentWord.split(""));
        setEditedIndex(null);
        setFeedbackState("idle");
        if (error) dispatch(clearError());
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!isPlaying || loading || editedIndex === null) return;
        const guessWord = tiles.join("");
        dispatch(submitGuess({ sessionId, guessWord }));
    };

    // Dynamic border & glow styling for tiles
    const getTileStyle = (idx) => {
        const isModified = editedIndex === idx;
        const isLocked = editedIndex !== null && editedIndex !== idx;

        if (feedbackState === "valid") {
            return "border-emerald-400 bg-emerald-500/25 shadow-[0_0_24px_rgba(52,211,153,0.85)] scale-105";
        }
        if (feedbackState === "invalid") {
            return "border-rose-500 bg-rose-500/25 shadow-[0_0_24px_rgba(244,63,94,0.85)] animate-bounce";
        }
        if (isModified) {
            return "border-amber-300 bg-white/40 shadow-[0_0_16px_rgba(251,191,36,0.5)] scale-105";
        }
        if (isLocked) {
            return "border-current/15 bg-white/10 opacity-60 cursor-not-allowed";
        }
        return "border-current/40 bg-white/25 hover:border-current/70 focus:scale-105 focus:border-current focus:bg-white/40";
    };

    return (
        <div className="flex w-full max-w-4xl flex-col items-center justify-center gap-8 lg:flex-row lg:items-start">
            {/* Center Playable Word Tile Area */}
            <div className="flex flex-1 flex-col items-center gap-6">
                {/* Mode & HUD Pill */}
                <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-full border border-current/25 bg-white/20 px-4 py-1 text-xs font-extrabold tracking-wider uppercase backdrop-blur-md">
            Mode: {mode.replace("_", " ")}
          </span>
                    <span className="rounded-full border border-current/25 bg-white/20 px-4 py-1 text-xs font-extrabold backdrop-blur-md">
            Moves: {movesUsed}
          </span>
                    {movesRemaining !== null && (
                        <span className="rounded-full border border-amber-400/50 bg-amber-500/25 px-4 py-1 text-xs font-extrabold backdrop-blur-md">
              Moves Left: {movesRemaining}
            </span>
                    )}
                    {formattedClock !== null && (
                        <span className="rounded-full border border-rose-400/50 bg-rose-500/25 px-4 py-1 font-mono text-xs font-extrabold backdrop-blur-md">
              Time: {formattedClock}
            </span>
                    )}
                </div>

                {/* Target Word Goal Display */}
                {targetWord && (
                    <div className="flex flex-col items-center gap-1.5">
            <span className="text-xs font-bold tracking-widest uppercase opacity-75">
              Target Goal
            </span>
                        <div className="flex gap-2">
                            {targetWord.split("").map((char, idx) => (
                                <div
                                    key={idx}
                                    className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-dashed border-current/45 bg-white/10 text-xl font-black"
                                >
                                    {char}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Single Editable Current Word Rung */}
                <form onSubmit={handleSubmit} className="flex flex-col items-center gap-5">
                    <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-bold tracking-widest uppercase opacity-80">
              {isPlaying
                  ? editedIndex === null
                      ? "Click any letter tile & change 1 letter"
                      : "1 letter changed — submit or reset"
                  : "Final Word"}
            </span>

                        <div className="flex gap-3">
                            {tiles.map((letter, idx) => {
                                const isLocked =
                                    !isPlaying || (editedIndex !== null && editedIndex !== idx);
                                return (
                                    <input
                                        key={idx}
                                        ref={(el) => (inputRefs.current[idx] = el)}
                                        type="text"
                                        maxLength={1}
                                        value={letter}
                                        disabled={isLocked}
                                        onFocus={(e) => e.target.select()}
                                        onChange={(e) => handleTileChange(idx, e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(idx, e)}
                                        className={`h-20 w-20 rounded-2xl border-3 text-center text-4xl font-black uppercase backdrop-blur-md transition-all duration-300 focus:outline-none ${getTileStyle(
                                            idx
                                        )}`}
                                    />
                                );
                            })}
                        </div>
                    </div>

                    {/* Submit & Reset Controls */}
                    {isPlaying && (
                        <div className="flex items-center gap-3">
                            <button
                                type="submit"
                                disabled={editedIndex === null || loading}
                                className="rounded-full border-2 border-current/35 bg-white/30 px-10 py-3.5 text-base font-extrabold tracking-wider shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-white/45 active:scale-95 disabled:opacity-40"
                            >
                                {loading ? "CHECKING..." : "SUBMIT MOVE"}
                            </button>

                            {editedIndex !== null && (
                                <button
                                    type="button"
                                    onClick={resetTurn}
                                    title="Undo letter change"
                                    className="flex items-center gap-1.5 rounded-full border-2 border-current/25 bg-white/15 px-4 py-3.5 text-sm font-bold backdrop-blur-md transition hover:bg-white/30"
                                >
                                    <RotateCcw className="h-4 w-4" /> Reset
                                </button>
                            )}
                        </div>
                    )}
                </form>

                {/* Red Error Message Banner */}
                {error && (
                    <div className="rounded-2xl border border-rose-500/70 bg-rose-500/25 px-5 py-3 text-center text-sm font-bold shadow-[0_0_20px_rgba(244,63,94,0.4)] backdrop-blur-md">
                        {error}
                    </div>
                )}

                {/* End-of-Round Banner (WON / LAND_OF_NO_RETURN / TIME_UP / NO_MOVES_LEFT) */}
                {!isPlaying && (
                    <div className="flex flex-col items-center gap-4 rounded-3xl border-2 border-current/35 bg-white/25 p-6 text-center shadow-xl backdrop-blur-md">
            <span className="text-xs font-black tracking-widest uppercase opacity-75">
              {status.replaceAll("_", " ")}
            </span>
                        <p className="text-lg font-extrabold">{message}</p>
                        <button
                            onClick={() => dispatch(clearSavedSession())}
                            className="rounded-full border-2 border-current/30 bg-white/35 px-8 py-3 text-base font-black tracking-wide shadow-md transition hover:scale-105"
                        >
                            PLAY AGAIN
                        </button>
                    </div>
                )}
            </div>

            {/* Right Side Panel: History of Words */}
            <WordHistoryPanel pathHistory={pathHistory} />

            <WordHistoryPanel pathHistory={pathHistory} />
        </div>
    );
}

