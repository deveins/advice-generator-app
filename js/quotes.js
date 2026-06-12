import { state } from "./state.js";
import { saveState } from "./storage.js";

export async function fetchAdvice() {
    try {
        const response = await fetch ("https://api.adviceslip.com/advice");
        if (!response.ok) throw new Error("Failed to fetch advice");
        const data = await response.json();
        const advice = data.slip;
        const exists = state.history.some(item => item.id === advice.id);
        state.currentAdvice = advice;
        if (!exists) state.history.unshift(advice);
        if (state.history.length > 10) state.history.pop();
        saveState(state);
    } catch (error) {
        console.error(error);
    }
}

