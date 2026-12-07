
const BASE_URL = "/api/v1/game";

async function handleResponse(response) {
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.detail || "Something went wrong");
    }
    return data;
}

export const gameApi = {
    startGame: async (mode = "classic", wordLength = null) => {
        const response = await fetch(`${BASE_URL}/start`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ mode, word_length: wordLength }),
        });
        return handleResponse(response);
    },

    submitMove: async (sessionId, guessWord) => {
        const response = await fetch(`${BASE_URL}/move`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ session_id: sessionId, guess_word: guessWord }),
        });
        return handleResponse(response);
    },

    getSession: async (sessionId) => {
        const response = await fetch(`${BASE_URL}/${sessionId}`);
        return handleResponse(response);
    },
};
