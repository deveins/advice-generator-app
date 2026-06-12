import { initUi } from "./ui.js";
import { fetchAdvice } from "./quotes.js";
import { renderAdvice } from "./ui.js";
import { loadState } from "./storage.js";
import { state } from "./state.js";

loadState(state);
await fetchAdvice();
initUi();
renderAdvice();
