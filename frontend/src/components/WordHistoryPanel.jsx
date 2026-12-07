export default function WordHistoryPanel({ pathHistory }) {
    return (
        <aside className="w-full rounded-3xl border-2 border-current/25 bg-white/20 p-5 shadow-lg backdrop-blur-md lg:w-64">
            <h3 className="mb-3 border-b border-current/20 pb-2 text-center text-sm font-black tracking-wider uppercase">
                History of words
            </h3>

            <ol className="flex max-h-72 flex-col gap-2 overflow-y-auto pr-1">
                {pathHistory.map((word, idx) => (
                    <li
                        key={`${word}-${idx}`}
                        className="flex items-center justify-between rounded-xl border border-current/15 bg-white/15 px-3 py-2 font-mono text-base font-bold tracking-widest"
                    >
                        <span className="text-xs opacity-60">#{idx + 1}</span>
                        <span>{word}</span>
                        <span className="text-xs opacity-60">
              {idx === 0 ? "START" : ""}
            </span>
                    </li>
                ))}
            </ol>
        </aside>
    );
}
