import { useDispatch, useSelector } from "react-redux";
import { setScreen, startNewGame } from "../store/slices/gameSlice";

export default function StartScreen() {
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.game);

    const handleQuickPlay = () => {
        dispatch(startNewGame({ mode: "classic", wordLength: null }));
    };

    return (
        <div className="flex w-full max-w-md flex-col items-center gap-6 text-center">
            <div className="mb-4">
                <h1 className="text-5xl font-black tracking-tight drop-shadow-sm">
                    WORD LADDER
                </h1>
                <p className="mt-2 text-sm font-medium opacity-80">
                    Change one letter at a time. Avoid the Land of No Return.
                </p>
            </div>

            {error && (
                <div className="w-full rounded-2xl border border-rose-400/50 bg-rose-500/20 px-4 py-3 text-sm font-medium backdrop-blur-md">
                    {error}
                </div>
            )}

            <button
                onClick={handleQuickPlay}
                disabled={loading}
                className="w-72 rounded-full border-2 border-current/30 bg-white/25 py-4 text-lg font-extrabold tracking-wider shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-white/35 active:scale-95 disabled:opacity-50"
            >
                {loading ? "LOADING..." : "PLAY GAME"}
            </button>

            <button
                onClick={() => dispatch(setScreen("mode_select"))}
                disabled={loading}
                className="w-72 rounded-full border-2 border-current/25 bg-white/15 py-3.5 text-base font-bold tracking-wide shadow-md backdrop-blur-md transition hover:scale-105 hover:bg-white/25 active:scale-95"
            >
                Game mode
            </button>
        </div>
    );
}
