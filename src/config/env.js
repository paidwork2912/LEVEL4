/** Validated access to public Vite environment settings. */
const environment = import.meta.env ?? {};

function readString(name, fallback = "") {
  const value = environment[name];
  return typeof value === "string" ? value.trim() : fallback;
}

export const appConfig = Object.freeze({
  apiBaseUrl: readString("VITE_API_BASE_URL", "/api").replace(/\/$/, ""),
  googleMapsApiKey: readString("VITE_GOOGLE_MAPS_API_KEY"),
});
