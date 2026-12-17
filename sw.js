// Service worker: guarda la app en el teléfono para que abra sin internet.
// Cada vez que cambies archivos de la app, sube este número (v2, v3...)
// para que los teléfonos descarguen la versión nueva.
const CACHE = "languages-v1";

const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png"
];

// 1. Al instalar: descarga y guarda todos los archivos.
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

// 2. Al activar: borra las versiones viejas guardadas.
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// 3. Al pedir un archivo:
//    - la página: intenta internet primero (para recibir mejoras) y, si no hay, usa la copia guardada.
//    - lo demás: usa la copia guardada.
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put("./index.html", copy));
          return res;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
