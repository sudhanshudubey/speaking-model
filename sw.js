// GitHub Pages can't send the two headers a browser needs before it lets a page use several processor cores.
// This service worker adds them to our own files, which makes the voice model several times faster.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", ev => ev.waitUntil(self.clients.claim()));
self.addEventListener("fetch", ev => {
  const r = ev.request;
  if (new URL(r.url).origin !== location.origin || (r.cache === "only-if-cached" && r.mode !== "same-origin")) return;
  ev.respondWith(fetch(r).then(res => {
    if (res.status === 0) return res;
    const headers = new Headers(res.headers);
    headers.set("Cross-Origin-Embedder-Policy", "require-corp");
    headers.set("Cross-Origin-Opener-Policy", "same-origin");
    headers.set("Cross-Origin-Resource-Policy", "cross-origin");
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  }));
});
