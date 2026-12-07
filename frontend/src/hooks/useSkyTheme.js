import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { syncAutoSky, toggleSunMoon } from "../store/slices/themeSlice";

export function useSkyTheme() {
    const dispatch = useDispatch();
    const { skyMode } = useSelector((state) => state.theme);

    useEffect(() => {
        const interval = setInterval(() => {
            dispatch(syncAutoSky());
        }, 60000);
        return () => clearInterval(interval);
    }, [dispatch]);

    const handleToggle = () => dispatch(toggleSunMoon());

    return { skyMode, toggleTheme: handleToggle };
}
