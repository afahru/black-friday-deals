// Filtering and sorting for the deal list. Pure functions: given the deals and
// the current filter state, they return the deals to show, in order.

export function discountOf(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedOf(deal) {
  return deal.was - deal.price;
}

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (discountOf(deal) < state.minDiscount) return false;
    if (state.verdict !== "All" && deal.verdict !== state.verdict) return false;
    if (q !== "" && !`${deal.title} ${deal.store} ${deal.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

export function sortDeals(deals, sort) {
  const shown = [...deals];
  if (sort === "discount") shown.sort((a, b) => discountOf(b) - discountOf(a) || savedOf(b) - savedOf(a));
  else if (sort === "saved") shown.sort((a, b) => savedOf(b) - savedOf(a));
  else if (sort === "price-low") shown.sort((a, b) => a.price - b.price);
  else if (sort === "price-high") shown.sort((a, b) => b.price - a.price);
  else if (sort === "name") shown.sort((a, b) => a.title.localeCompare(b.title));
  return shown;
}

export const CATEGORIES = ["All", "Electronics", "Audio", "Gaming", "Smart home", "Home", "Kitchen", "Toys", "Beauty", "Fitness"];
export const STORES = ["All", "Amazon", "Best Buy", "Walmart", "JCPenney"];
export const VERDICTS = [
  { value: "All", label: "Any verdict" },
  { value: "new-low", label: "New low" },
  { value: "strong", label: "Strong deal" },
  { value: "good", label: "Good deal" },
  { value: "small-cut", label: "Small cut" },
];
export const SORTS = [
  { value: "discount", label: "Biggest discount" },
  { value: "saved", label: "Most dollars saved" },
  { value: "price-low", label: "Lowest price" },
  { value: "price-high", label: "Highest price" },
  { value: "name", label: "Name A to Z" },
];
