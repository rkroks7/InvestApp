export const getWatchlist = () => {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("watchlist") || "[]");
};

export const addToWatchlist = (stock: any) => {
  const existing = getWatchlist();

  const alreadyExists = existing.find((s: any) => s.id === stock.id);
  if (alreadyExists) return existing;

  const updated = [...existing, stock];
  localStorage.setItem("watchlist", JSON.stringify(updated));
  return updated;
};