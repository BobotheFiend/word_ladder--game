import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { gameApi } from "../../api/gameApi";

const SESSION_KEY = "word_ladder_session_id";
const TARGET_KEY = "word_ladder_target_word";
const MODE_KEY = "word_ladder_mode";

export const restoreSession = createAsyncThunk(
    "game/restoreSession",
    async (_, { rejectWithValue }) => {
        const savedId = localStorage.getItem(SESSION_KEY);
        if (!savedId) return null;
        try {
            const data = await gameApi.getSession(savedId);
            return {
                ...data,
                target_word: localStorage.getItem(TARGET_KEY) || "",
                mode: localStorage.getItem(MODE_KEY) || "classic",
            };
        } catch (err) {
            localStorage.removeItem(SESSION_KEY);
            localStorage.removeItem(TARGET_KEY);
            localStorage.removeItem(MODE_KEY);
            return rejectWithValue(err.message);
        }
    }
);

export const startNewGame = createAsyncThunk(
    "game/startNewGame",
    async ({ mode = "classic", wordLength = null }, { rejectWithValue }) => {
        try {
            const data = await gameApi.startGame(mode, wordLength);
            localStorage.setItem(SESSION_KEY, data.session_id);
            localStorage.setItem(TARGET_KEY, data.target_word);
            localStorage.setItem(MODE_KEY, data.mode);
            return data;
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

export const submitGuess = createAsyncThunk(
    "game/submitGuess",
    async ({ sessionId, guessWord }, { rejectWithValue }) => {
        try {
            const data = await gameApi.submitMove(sessionId, guessWord);
            if (data.status !== "in_progress") {
                localStorage.removeItem(SESSION_KEY);
                localStorage.removeItem(TARGET_KEY);
                localStorage.removeItem(MODE_KEY);
            }
            return data;
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

const initialState = {
    screen: "start", // "start" | "continue" | "mode_select" | "playing"
    sessionId: null,
    mode: "classic",
    selectedWordLength: null, // null (Random) or 3..7
    status: "in_progress",
    currentWord: "",
    targetWord: "",
    pathHistory: [],
    movesUsed: 0,
    movesRemaining: null,
    timeRemainingSeconds: null,
    message: "",
    error: null,
    loading: false,
};

const gameSlice = createSlice({
    name: "game",
    initialState,
    reducers: {
        setScreen: (state, action) => {
            state.screen = action.payload;
            state.error = null;
        },
        setSelectedWordLength: (state, action) => {
            state.selectedWordLength = action.payload;
        },
        clearSavedSession: (state) => {
            localStorage.removeItem(SESSION_KEY);
            localStorage.removeItem(TARGET_KEY);
            localStorage.removeItem(MODE_KEY);
            Object.assign(state, initialState);
        },
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(restoreSession.fulfilled, (state, action) => {
                if (!action.payload || action.payload.status !== "in_progress") {
                    state.screen = "start";
                    return;
                }
                state.sessionId = action.payload.session_id;
                state.mode = action.payload.mode;
                state.status = action.payload.status;
                state.currentWord = action.payload.current_word;
                state.targetWord = action.payload.target_word;
                state.pathHistory = action.payload.path_history;
                state.movesUsed = action.payload.moves_used;
                state.movesRemaining = action.payload.moves_remaining;
                state.timeRemainingSeconds = action.payload.time_remaining_seconds;
                state.message = action.payload.message;
                state.screen = "continue"; // Screen No. 4
            })
            .addCase(restoreSession.rejected, (state) => {
                state.screen = "start";
            })
            .addCase(startNewGame.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(startNewGame.fulfilled, (state, action) => {
                state.loading = false;
                state.sessionId = action.payload.session_id;
                state.mode = action.payload.mode;
                state.status = action.payload.status;
                state.currentWord = action.payload.gotten_word;
                state.targetWord = action.payload.target_word;
                state.pathHistory = [action.payload.gotten_word];
                state.movesUsed = 0;
                state.movesRemaining = action.payload.max_moves;
                state.timeRemainingSeconds = action.payload.time_limit_seconds;
                state.message = action.payload.message;
                state.screen = "playing"; // Screen No. 2
            })
            .addCase(startNewGame.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(submitGuess.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(submitGuess.fulfilled, (state, action) => {
                state.loading = false;
                state.status = action.payload.status;
                state.currentWord = action.payload.current_word;
                state.pathHistory = action.payload.path_history;
                state.movesUsed = action.payload.moves_used;
                state.movesRemaining = action.payload.moves_remaining;
                state.timeRemainingSeconds = action.payload.time_remaining_seconds;
                state.message = action.payload.message;
            })
            .addCase(submitGuess.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const {
    setScreen,
    setSelectedWordLength,
    clearSavedSession,
    clearError,
} = gameSlice.actions;
export default gameSlice.reducer;
