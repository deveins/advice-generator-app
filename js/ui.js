import { state } from "./state.js";
import { saveState } from "./storage.js";
import { fetchAdvice } from "./quotes.js";

const quoteCard = document.querySelector(".advice-card");
const historyCard = document.querySelector(".history-card");
const favoritesCard = document.querySelector(".saved-card");

export function initUi() {
    changeView();
    initGenerateButton();
    initFavoriteButton();
    renderView();
    renderHistory();
    renderSaved();
}

function setView(view) {
    state.view = view;
    renderView();
}

function changeView() {
    document.querySelectorAll("[data-view]").forEach(button => {
        button.addEventListener("click", () => {
            setView(button.dataset.view);
        });
    });
    document.querySelectorAll(".back-btn").forEach(button => {
        button.addEventListener("click", () => {
            setView(button.dataset.view);
        });
    });
}

function renderView() {
    const view = state.view;
    quoteCard.classList.toggle("hidden", view !== "quote");
    historyCard.classList.toggle("hidden", view !== "history");
    favoritesCard.classList.toggle("hidden", view !== "favorites");
}

export function renderAdvice() {
    document.querySelector(".advice-id").textContent = `ADVICE #${state.currentAdvice.id}`;
    document.querySelector(".advice-card__text").textContent = state.currentAdvice.advice;
}

function initGenerateButton() {
    const button = document.getElementById("generate-advice-btn");

    button.addEventListener("click", async () => {
        await fetchAdvice();
        renderAdvice();
        renderFavoriteButton();
        renderHistory();
    });
}

function initFavoriteButton() {
    const button = document.getElementById("favorite-btn");

    button.addEventListener("click", () => {
        const exists = state.favorites.some(item => item.id === state.currentAdvice.id);
        if(!exists) state.favorites.unshift(state.currentAdvice);

        renderFavoriteButton();
        renderSaved();
        saveState(state);
    });
}

function renderFavoriteButton() {
    const button = document.getElementById("favorite-btn");
    const text = document.getElementById("favorite-text");

    const isSaved = state.favorites.some(
        item => item.id === state.currentAdvice.id
    );

    button.classList.toggle("saved-advice", isSaved);
    text.textContent = isSaved ? "Saved!" : "Save to favorites";
}

function renderHistory() {
    let html = "";
    const historyList = document.querySelector(".history-card__list");

    state.history.forEach(item => {
        const isSaved = state.favorites.some(favorite => favorite.id === item.id)
        html += `<div class="history-card__item">
                    <span class="history-card__itemID">#${item.id}</span>
                    <p class="history-card__text" data-text="quote" data-id="${item.id}">
                        ${item.advice}
                    </p>
                    <button class="favorite-btn action history-favorite-btn ${isSaved ? "is-saved" : ""}" aria-label="Add to favorites" data-id="${item.id}">
                        <svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                        </svg>
                    </button>
                </div>`
    });
    historyList.innerHTML = html;

    document.querySelectorAll(".history-card__text").forEach(text => {
        text.addEventListener("click", () => {
            const id = Number(text.dataset.id);
            const advice = state.history.find(item => item.id === id);
            state.currentAdvice = advice;
            renderAdvice();
            renderFavoriteButton();
            setView("quote");
        });
    });

    document.querySelectorAll(".history-favorite-btn").forEach(button => {
        button.addEventListener("click", () => {
            const id = Number(button.dataset.id);
            const exists = state.favorites.some(item => item.id === id);
            const advice = state.history.find(item => item.id === id);
            if (exists) {
                state.favorites = state.favorites.filter(item => item.id !== id);
                button.classList.remove("saved");
            }
            else {
                state.favorites.unshift(advice);
                button.classList.add("saved");
            }
            saveState(state);
            renderFavoriteButton();
            renderSaved();
        });
    });

    document.querySelector(".history-card__clear").addEventListener("click", () => {
        state.history = [];
        saveState(state);
        renderHistory();
        renderFavoriteButton();
    });

    const hasHistory = state.history.length > 0;
    document.querySelector(".history-card__empty").classList.toggle("hidden", hasHistory);
}

function renderSaved() {
    let html = "";
    const savedList = document.querySelector(".saved-card__list");

    state.favorites.forEach(item => {
        html += `<div class="saved-card__item">
                    <span class="saved-card__itemID">#${item.id}</span>
                    <p class="saved-card__text" data-text="quote">
                        ${item.advice}
                    </p>
                    <button class="favorite-btn action saved saved-favorite-btn" aria-label="Add to favorites" data-id="${item.id}">
                        <svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                        </svg>
                    </button>
                </div>`
    });
    savedList.innerHTML = html;

    document.querySelector(".saved-card__clear").addEventListener("click", () => {
        state.favorites = [];
        saveState(state);
        renderFavoriteButton();
        renderSaved();
    });

    document.querySelectorAll(".saved-favorite-btn").forEach(button => {
        button.addEventListener("click", () => {
            const id = Number(button.dataset.id);
            state.favorites = state.favorites.filter(item => item.id !== id);
            saveState(state);
            renderFavoriteButton();
            renderSaved();
        });
    });

    const hasFavorites = state.favorites.length > 0;
    document.querySelector(".saved-card__empty").classList.toggle("hidden", hasFavorites);
}   