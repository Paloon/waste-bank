// The shared school device opens the site once with ?kiosk=1; the choice is
// remembered on that device (?kiosk=0 turns it off). Everyone else is on their
// own phone, where a 90-second kick-out while reading only gets in the way.
const KEY = "ting-khaya:kiosk";

function detect() {
  try {
    const flag = new URLSearchParams(window.location.search).get("kiosk");
    if (flag === "1") localStorage.setItem(KEY, "1");
    if (flag === "0") localStorage.removeItem(KEY);
    return localStorage.getItem(KEY) === "1";
  } catch {
    // Storage blocked: fall back to the URL alone.
    return new URLSearchParams(window.location.search).get("kiosk") === "1";
  }
}

export const isKiosk = typeof window !== "undefined" && detect();
