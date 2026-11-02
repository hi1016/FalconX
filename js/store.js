export function users() {
  try { return JSON.parse(localStorage.getItem("falconx-users") || "[]"); }
  catch (e) { return []; }
}

export function saveUsers(list) {
  localStorage.setItem("falconx-users", JSON.stringify(list));
}

export function session() {
  try { return JSON.parse(localStorage.getItem("falconx-session") || "null"); }
  catch (e) { return null; }
}

export function setSession(value) {
  if (value) localStorage.setItem("falconx-session", JSON.stringify(value));
  else localStorage.removeItem("falconx-session");
}

export function params() {
  return new URLSearchParams(location.search);
}

export function planName(id) {
  return { month: "1 month", year: "1 year", year2: "2 years", business: "Business", vip: "VIP" }[id] || "2 years";
}
