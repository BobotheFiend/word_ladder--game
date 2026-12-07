import { useDispatch, useSelector } from "react-redux";
import { clearSavedSession, setScreen } from "../store/slices/gameSlice";

export default function ContinueScreen() {
    const dispatch = useDispatch();
    const { currentWord, targetWord, mode } = useSelector((state) => state.game);

    return (
        <div className="flex w-full max-w-md flex-col items-center gap-6 text-center">
            <div className="mb-2">
                <h1 className="text-4xl font-black tracking-tight">WELCOME BACK</h1>
                <p className="mt-2 text-sm font-medium opacity-80">
                    Ongoing <span className="font-bold uppercase">{mode.replace("_", " ")}</span>{" "}
                    match: <span className="font-bold">{currentWord}</span> →{" "}
                    <span className="font-bold">{targetWord || "GOAL"}</span>
                </p>
            </div>

            <button
                onClick={() => dispatch(setScreen("playing"))}
                className="w-72 rounded-full border-2 border-current/30 bg-white/25 py-4 text-lg font-extrabold tracking-wide shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-white/35 active:scale-95"
            >
                Continue game
            </button>

            <button
                onClick={() => dispatch(clearSavedSession())}
                className="w-72 rounded-full border-2 border-current/25 bg-white/15 py-3.5 text-base font-bold tracking-wide shadow-md backdrop-blur-md transition hover:scale-105 hover:bg-white/25 active:scale-95"
            >
                Start new game
            </button>
        </div>
    );
}
