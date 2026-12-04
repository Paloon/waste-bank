// Shared browser/server defaults. Financial limits are always enforced by the server.
const imageBytes = 400 * 1024;
export const policy = Object.freeze({
  idleMs: 90_000,
  // Own phone/PC (not the school kiosk): the page stays open this long while
  // idle. The browser keeps renewing the 90-second server session meanwhile,
  // so a closed or frozen tab still expires on the server as before.
  personalIdleMs: 10 * 60_000,
  warningMs: 20_000,
  heartbeatMs: 20_000,
  absoluteMs: 8 * 60 * 60_000,
  successMs: 60_000,
  imageBytes,
  imageUriCharacters: Math.ceil((imageBytes * 4) / 3) + 100,
  imagePixels: 40_000_000,
  maxRoom: 30,
  maxNumber: 60,
  maxGrade: 6,
  largeAdjustment: 1000,
  // Conduct-score certificates: one point costs this many Coins; at most this many per request.
  conductCoinsPerPoint: 20,
  conductMaxPoints: 5,
  pageSize: 50,
  requestDays: 7,
});
