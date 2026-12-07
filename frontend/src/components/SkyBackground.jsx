import { Sun, Moon } from "lucide-react";
import { useSkyTheme } from "../hooks/useSkyTheme";

const SKY_GRADIENTS = {
    day: "from-sky-300 via-sky-200 to-amber-50 text-slate-900",
    sunset: "from-indigo-900 via-rose-500 to-amber-300 text-white",
    night: "from-slate-950 via-indigo-950 to-slate-900 text-slate-100",
};

function BirdIcon({ className }) {
    return (
        <svg viewBox="0 0 64 32" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <path d="M2 20 Q16 4 32 18 Q48 4 62 20" />
        </svg>
    );
}

function SeagullIcon({ className }) {
    return (
        <svg viewBox="0 0 80 32" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M2 24 C18 6, 30 12, 40 20 C50 12, 62 6, 78 24" />
        </svg>
    );
}

function BatIcon({ className }) {
    return (
        <svg viewBox="0 0 80 36" className={className} fill="currentColor">
            <path d="M40 16 C35 10, 22 4, 4 14 C14 18, 18 24, 24 22 C28 28, 34 24, 40 28 C46 24, 52 28, 56 22 C62 24, 66 18, 76 14 C58 4, 45 10, 40 16 Z" />
        </svg>
    );
}

export default function SkyBackground({ children }) {
    const { skyMode, toggleTheme } = useSkyTheme();

    return (
        <div
            className={`relative min-h-screen w-full overflow-hidden bg-gradient-to-b transition-colors duration-700 ${SKY_GRADIENTS[skyMode]}`}
        >
            {/* Inline Keyframes for Drifting Sky Creatures */}
            <style>{`
        @keyframes glideAcross {
          0% { transform: translateX(-12vw) translateY(0px); }
          50% { transform: translateX(50vw) translateY(-14px); }
          100% { transform: translateX(112vw) translateY(0px); }
        }
        .animate-glide-slow { animation: glideAcross 26s linear infinite; }
        .animate-glide-mid { animation: glideAcross 19s linear infinite 4s; }
        .animate-glide-fast { animation: glideAcross 15s linear infinite 9s; }
      `}</style>

            {/* Ambient Sky Layer */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {skyMode === "day" && (
                    <>
                        <BirdIcon className="animate-glide-slow absolute top-16 left-0 h-6 w-10 text-slate-700/60" />
                        <BirdIcon className="animate-glide-mid absolute top-28 left-0 h-5 w-8 text-slate-700/50" />
                        <BirdIcon className="animate-glide-fast absolute top-20 left-0 h-4 w-7 text-slate-700/40" />
                    </>
                )}

                {skyMode === "sunset" && (
                    <>
                        <div className="absolute bottom-12 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-amber-200/40 blur-2xl" />
                        <SeagullIcon className="animate-glide-slow absolute top-20 left-0 h-7 w-12 text-amber-100/80" />
                        <SeagullIcon className="animate-glide-mid absolute top-32 left-0 h-5 w-10 text-amber-100/65" />
                    </>
                )}

                {skyMode === "night" && (
                    <>
                        <div className="absolute top-12 left-16 h-2 w-2 rounded-full bg-white/70" />
                        <div className="absolute top-24 left-1/3 h-1.5 w-1.5 rounded-full bg-white/50" />
                        <div className="absolute top-16 right-1/4 h-2 w-2 rounded-full bg-white/60" />
                        <BatIcon className="animate-glide-slow absolute top-20 left-0 h-7 w-14 text-indigo-300/60" />
                        <BatIcon className="animate-glide-mid absolute top-36 left-0 h-6 w-12 text-indigo-300/45" />
                        <BatIcon className="animate-glide-fast absolute top-14 left-0 h-5 w-10 text-indigo-300/35" />
                    </>
                )}
            </div>

            {/* Top-Right Sun / Moon Pill Toggle (From Your Sketches) */}
            <header className="relative z-20 flex items-center justify-end p-5">
                <button
                    onClick={toggleTheme}
                    aria-label="Toggle Day and Night Sky"
                    className="flex items-center gap-3 rounded-full border border-current/25 bg-white/20 px-4 py-2 shadow-md backdrop-blur-md transition hover:scale-105"
                >
                    <Sun
                        className={`h-5 w-5 transition-transform ${
                            skyMode === "day" ? "scale-125 text-amber-500" : "opacity-50"
                        }`}
                    />
                    <span
                        className={`h-4 w-4 rounded-full border border-current/40 transition-all ${
                            skyMode === "night" ? "translate-x-1 bg-indigo-300" : "-translate-x-1 bg-amber-400"
                        }`}
                    />
                    <Moon
                        className={`h-5 w-5 transition-transform ${
                            skyMode === "night" ? "scale-125 text-indigo-300" : "opacity-50"
                        }`}
                    />
                </button>
            </header>

            {/* Active Screen Content */}
            <main className="relative z-10 flex min-h-[calc(100vh-84px)] items-center justify-center px-4 pb-10">
                {children}
            </main>
        </div>
    );
}
