import { ArrowLeft } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
    setScreen,
    setSelectedWordLength,
    startNewGame,
} from "../store/slices/gameSlice";

const LENGTH_OPTIONS = [
    { label: "RANDOMIZE ?", value: null },
    { label: "3", value: 3 },
    { label: "4", value: 4 },
    { label: "5", value: 5 },
    { label: "6", value: 6 },
    { label: "7", value: 7 },
];

const MODES = [
    { id: "classic", label: "Classic", desc: "No timer, unlimited moves" },
    { id: "time_attack", label: "Time Attack", desc: "Beat the 3:00 clock" },
    { id: "hardcore", label: "Hardcore", desc: "Strict move limit" },
];

export default function ModeSelectScreen() {
    const dispatch = useDispatch();
    const { selectedWordLength, loading, error } = useSelector(
        (state) => state.game
    );

    const handleSelectMode = (modeId) => {
        dispatch(startNewGame({ mode: modeId, wordLength: selectedWordLength }));
    };

    return (
        <div className="flex w-full max-w-md flex-col items-center gap-6 text-center">
            <div className="flex w-full items-center justify-between">
                <button
                    onClick={() => dispatch(setScreen("start"))}
                    className="flex items-center gap-1 rounded-full border border-current/25 bg-white/15 px-3 py-1.5 text-sm font-semibold backdrop-blur-md transition hover:bg-white/25"
                >
                    <ArrowLeft className="h-4 w-4" /> Back
                </button>
                <h2 className="text-xl font-black tracking-wide">GAME SETUP</h2>
                <div className="w-16" />
            </div>

            {/* Number of Boards / Word Length Selector (3-7) */}
            <div className="w-full rounded-3xl border border-current/20 bg-white/15 p-4 backdrop-blur-md">
                <p className="mb-3 text-xs font-bold tracking-widest uppercase opacity-80">
                    Choose Your Word Letter Puzzle
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                    {LENGTH_OPTIONS.map((opt) => {
                        const active = selectedWordLength === opt.value;
                        return (
                            <button
                                key={opt.label}
                                onClick={() => dispatch(setSelectedWordLength(opt.value))}
                                className={`rounded-full border px-4 py-1.5 text-sm font-extrabold transition ${
                                    active
                                        ? "scale-105 border-current bg-white/45 shadow-sm"
                                        : "border-current/20 bg-white/10 hover:bg-white/25"
                                }`}
                            >
                                {opt.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {error && (
                <div className="w-full rounded-2xl border border-rose-400/50 bg-rose-500/20 px-4 py-2.5 text-sm font-medium">
                    {error}
                </div>
            )}

            {/* Three Stacked Mode Pills (From Your Sketch) */}
            <div className="flex w-full flex-col items-center gap-4">
                {MODES.map((m) => (
                    <button
                        key={m.id}
                        onClick={() => handleSelectMode(m.id)}
                        disabled={loading}
                        className="flex w-72 flex-col items-center rounded-full border-2 border-current/30 bg-white/20 py-3.5 shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-white/35 active:scale-95 disabled:opacity-50"
                    >
                        <span className="text-lg font-extrabold">{m.label}</span>
                        <span className="text-xs opacity-75">{m.desc}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
