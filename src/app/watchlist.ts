const KEY = "movie_watchlist";
const CHANGE = "cinematic-watchlist-change";
let fallback = "[]";
let memoryOnly = false;

export function parseWatchlist(raw: string): number[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value)
      ? [...new Set(value.filter((id): id is number => Number.isSafeInteger(id) && id > 0))]
      : [];
  } catch {
    return [];
  }
}

export function getSnapshot(): string {
  if (memoryOnly) return fallback;
  try {
    return window.localStorage.getItem(KEY) ?? fallback;
  } catch {
    return fallback;
  }
}

export function getServerSnapshot(): string {
  return "[]";
}

export function subscribe(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) {
      fallback = event.newValue ?? "[]";
      memoryOnly = false;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE, listener);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE, listener);
  };
}

export function saveWatchlist(ids: number[]): boolean {
  fallback = JSON.stringify(ids);
  let persisted = true;
  try {
    window.localStorage.setItem(KEY, fallback);
    memoryOnly = false;
  } catch {
    memoryOnly = true;
    persisted = false;
  }
  window.dispatchEvent(new Event(CHANGE));
  return persisted;
}
