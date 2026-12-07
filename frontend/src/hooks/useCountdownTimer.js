import { useEffect, useState } from "react";

export function useCountdownTimer(initialSeconds, isActive) {
    const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

    useEffect(() => {
        setSecondsLeft(initialSeconds);
    }, [initialSeconds]);

    useEffect(() => {
        if (!isActive || secondsLeft === null || secondsLeft <= 0) return;

        const timer = setInterval(() => {
            setSecondsLeft((prev) =>
                prev > 0 ? Math.max(0, Math.floor(prev - 1)) : 0
            );
        }, 1000);

        return () => clearInterval(timer);
    }, [isActive, secondsLeft]);

    const formatted =
        secondsLeft !== null
            ? `${Math.floor(secondsLeft / 60)}:${String(
                Math.floor(secondsLeft % 60)
            ).padStart(2, "0")}`
            : null;

    return { secondsLeft, formatted };
}
