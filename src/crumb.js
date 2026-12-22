// The Crumb widget, for a teammate who plays the test customer. Crumb opens
// this page with a short-lived token after the #. Everyone else gets the shop
// without a widget.
const CRUMB = "https://crumb-app.localhostlabs.net";
const KEY = "crumb-test-customer";

const fromLink = new URLSearchParams(location.hash.slice(1)).get("crumb");
if (fromLink) {
  sessionStorage.setItem(KEY, fromLink);
  history.replaceState(null, "", location.pathname + location.search);
}

const token = sessionStorage.getItem(KEY);
const claims = readClaims(token);
if (claims) {
  const script = document.createElement("script");
  script.src = `${CRUMB}/widget.js`;
  script.dataset.workspace = claims.iss;
  script.dataset.userJwt = token;
  script.dataset.record = "off";
  document.body.append(script);
  watchVersion();
} else {
  sessionStorage.removeItem(KEY);
}

function readClaims(jwt) {
  try {
    const text = atob(jwt.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"));
    const read = JSON.parse(text);
    return read.exp * 1000 > Date.now() ? read : null;
  } catch {
    return null;
  }
}

// Say so when a fix goes live, so the customer can try it.
async function watchVersion() {
  const version = async () => {
    try {
      const answer = await fetch(`version.json?at=${Date.now()}`, { cache: "no-store" });
      return answer.ok ? (await answer.json()).version : null;
    } catch {
      return null;
    }
  };
  const first = document.documentElement.dataset.version || (await version());
  const timer = setInterval(async () => {
    const now = document.hidden ? null : await version();
    if (!now || now === first) return;
    clearInterval(timer);
    document.querySelector("#updated").hidden = false;
  }, 5000);
  document.querySelector("#reload").addEventListener("click", () => location.reload());
}
