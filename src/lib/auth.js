export function getActiveRole() {
  if (typeof window === "undefined") return "OWNER";

  return localStorage.getItem("activeRole") || "OWNER";
}

export function setActiveRole(role) {
  if (typeof window === "undefined") return;

  localStorage.setItem("activeRole", role);
}

export function removeActiveRole() {
  if (typeof window === "undefined") return;

  localStorage.removeItem("activeRole");
}