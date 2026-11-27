// Friday Verdict: the deal finder itself. Hash routes, filter state, and the
// wiring between the controls and the list. The list re-renders in place as
// you type or change a filter, so search and filters never need a reload.
//
//   #/            the list, with search and filters
//   #/deal/<id>   one deal, every fact about it
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, CHECKED } from "./data.js";
import { applyFilters, sortDeals, CATEGORIES, STORES, VERDICTS, SORTS } from "./filters.js";
import { listPage, dealPage, missing, card } from "./views.js";

const app = document.getElementById("app");
const state = { query: "", category: "All", store: "All", minDiscount: 0, verdict: "All", sort: "discount" };

const counts = {
  total: deals.length,
  stores: new Set(deals.map((d) => d.store)).size,
  categories: CATEGORIES,
  storesList: STORES,
  verdicts: VERDICTS,
  sorts: SORTS,
};

function shownDeals() {
  return sortDeals(applyFilters(deals, state), state.sort);
}

function renderList() {
  const shown = shownDeals();
  app.innerHTML = listPage(shown, state, counts);
  const count = app.querySelector("#count");

  const refresh = () => {
    const next = shownDeals();
    const current = app.querySelector(".grid") || app.querySelector(".empty");
    const html = next.length === 0
      ? `<p class="empty">No deal matches those filters. Loosen the discount or clear the search.</p>`
      : `<div class="grid">${next.map(card).join("")}</div>`;
    if (current) current.outerHTML = html;
    else app.insertAdjacentHTML("beforeend", html);
    if (count) count.textContent = `${next.length} of ${counts.total} deals shown`;
  };

  app.querySelector("#q").addEventListener("input", (event) => {
    state.query = event.target.value;
    refresh();
  });
  app.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      state.category = button.dataset.category;
      app.querySelectorAll("[data-category]").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      refresh();
    });
  });
  app.querySelector("#store").addEventListener("change", (event) => {
    state.store = event.target.value;
    refresh();
  });
  app.querySelector("#mindisc").addEventListener("change", (event) => {
    state.minDiscount = Number(event.target.value);
    refresh();
  });
  app.querySelector("#verdict").addEventListener("change", (event) => {
    state.verdict = event.target.value;
    refresh();
  });
  app.querySelector("#sort").addEventListener("change", (event) => {
    state.sort = event.target.value;
    refresh();
  });
}

function applyHashFilters() {
  const query = location.hash.split("?")[1];
  if (!query) return;
  const params = new URLSearchParams(query);
  const category = params.get("category");
  if (category && CATEGORIES.includes(category)) state.category = category;
  const store = params.get("store");
  if (store && STORES.includes(store)) state.store = store;
  const min = Number(params.get("min"));
  if (Number.isInteger(min) && min >= 0 && min <= 90) state.minDiscount = min;
  const verdict = params.get("verdict");
  if (verdict && VERDICTS.some((v) => v.value === verdict)) state.verdict = verdict;
  const sort = params.get("sort");
  if (sort && SORTS.some((s) => s.value === sort)) state.sort = sort;
  const q = params.get("q");
  if (q !== null) state.query = q;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Friday Verdict`;
    app.innerHTML = found ? dealPage(found) : missing();
  } else {
    applyHashFilters();
    document.title = "Friday Verdict: Black Friday deals, checked today";
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

document.getElementById("checked-line").textContent =
  `Prices checked ${new Date(CHECKED).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" })} UTC. Prices change; the store's page is the final word.`;

window.addEventListener("hashchange", render);
render();
