// HTML for each page, built from the deal data. Every value is escaped before
// it goes into the page, and every price and discount is computed from the two
// prices in data.js, so the numbers on screen always add up.

import { discountOf, savedOf } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const day = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

const VERDICT_LABEL = {
  "new-low": "New low",
  strong: "Strong deal",
  good: "Good deal",
  "small-cut": "Small cut",
};

export function verdictBadge(deal) {
  return `<span class="verdict verdict-${deal.verdict}">${VERDICT_LABEL[deal.verdict]}</span>`;
}

export function card(deal) {
  return `<article class="card">
  <div class="card-top">${verdictBadge(deal)}<span class="off">${discountOf(deal)}% off</span></div>
  <h2><a href="#/deal/${encodeURIComponent(deal.id)}">${escape(deal.title)}</a></h2>
  <p class="meta">${escape(deal.store)} · ${escape(deal.category)}</p>
  <p class="price">${usd(deal.price)} <s>${usd(deal.was)}</s></p>
  <p class="saved">You save ${usd(savedOf(deal))}</p>
  <p class="note">${escape(deal.note)}</p>
  <p class="checked">Checked ${day(deal.checked)}</p>
  <p class="actions"><a class="store-link" href="${escape(deal.url)}" rel="noopener">View at ${escape(deal.store)}</a></p>
</article>`;
}

export function listPage(deals, state, counts) {
  const rows = deals.length === 0
    ? `<p class="empty">No deal matches those filters. Loosen the discount or clear the search.</p>`
    : `<div class="grid">${deals.map(card).join("")}</div>`;
  return `<h1>Black Friday deals, checked today</h1>
<p class="lede">${counts.total} real deals from ${counts.stores} stores. Every price was read from the store's own Black Friday release or a deals roundup that names the store, and every card says when it was checked and whether it is really a deal.</p>
<section class="controls" aria-label="Find a deal">
  <label class="search">Search <input id="q" type="search" placeholder="Headphones, TV, LEGO…" value="${escape(state.query)}"></label>
  <fieldset class="chips"><legend>Category</legend>${counts.categories.map((c) => `<button type="button" data-category="${escape(c)}" aria-pressed="${state.category === c}">${escape(c)}</button>`).join("")}</fieldset>
  <div class="selects">
    <label>Store <select id="store">${counts.storesList.map((s) => `<option ${state.store === s ? "selected" : ""}>${escape(s)}</option>`).join("")}</select></label>
    <label>At least <select id="mindisc"><option value="0" ${state.minDiscount === 0 ? "selected" : ""}>any discount</option><option value="20" ${state.minDiscount === 20 ? "selected" : ""}>20% off</option><option value="30" ${state.minDiscount === 30 ? "selected" : ""}>30% off</option><option value="40" ${state.minDiscount === 40 ? "selected" : ""}>40% off</option><option value="50" ${state.minDiscount === 50 ? "selected" : ""}>50% off</option></select></label>
    <label>Verdict <select id="verdict">${counts.verdicts.map((v) => `<option value="${v.value}" ${state.verdict === v.value ? "selected" : ""}>${escape(v.label)}</option>`).join("")}</select></label>
    <label>Sort <select id="sort">${counts.sorts.map((s) => `<option value="${s.value}" ${state.sort === s.value ? "selected" : ""}>${escape(s.label)}</option>`).join("")}</select></label>
  </div>
</section>
<p class="count" id="count">${deals.length} of ${counts.total} deals shown</p>
${rows}`;
}

export function dealPage(deal) {
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(deal.title)}</h1>
<p>${verdictBadge(deal)} <span class="off big">${discountOf(deal)}% off</span></p>
<p class="verdict-note">${escape(deal.note)}</p>
<dl>
  <dt>Store</dt><dd>${escape(deal.store)}</dd>
  <dt>Category</dt><dd>${escape(deal.category)}</dd>
  <dt>Sale price</dt><dd>${usd(deal.price)}</dd>
  <dt>Usual price</dt><dd>${usd(deal.was)}</dd>
  <dt>You save</dt><dd>${usd(savedOf(deal))} (${discountOf(deal)}% off)</dd>
  <dt>Price checked</dt><dd>${day(deal.checked)}</dd>
  <dt>Read in</dt><dd>${escape(deal.source)}</dd>
</dl>
<p><a class="store-link" href="${escape(deal.url)}" rel="noopener">Find it at ${escape(deal.store)}</a></p>
<p class="fine">Prices change during Black Friday week. The store's page is the final word before you buy.</p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
