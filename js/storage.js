export function saveState(state) {
    localStorage.setItem("history", JSON.stringify(state.history));
    localStorage.setItem("favorites", JSON.stringify(state.favorites));
}

export function loadState(state) {
    state.history = JSON.parse(localStorage.getItem("history")) || [];
    state.favorites = JSON.parse(localStorage.getItem("favorites")) || [];
}