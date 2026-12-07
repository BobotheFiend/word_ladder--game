import { createSlice } from "@reduxjs/toolkit";

const detectTimeTheme = () => {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 17) return "day";     // Birds flying
    if (hour >= 17 && hour < 19) return "sunset"; // Seagulls gliding
    return "night";                               // Bats flying
};

const themeSlice = createSlice({
    name: "theme",
    initialState: {
        skyMode: detectTimeTheme(), // "day" | "sunset" | "night"
        manualOverride: false,
    },
    reducers: {
        toggleSunMoon: (state) => {
            state.manualOverride = true;
            state.skyMode = state.skyMode === "night" ? "day" : "night";
        },
        syncAutoSky: (state) => {
            if (!state.manualOverride) {
                state.skyMode = detectTimeTheme();
            }
        },
    },
});

export const { toggleSunMoon, syncAutoSky } = themeSlice.actions;
export default themeSlice.reducer;
