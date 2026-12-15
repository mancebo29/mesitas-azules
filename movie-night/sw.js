const ERROR_TEXT = 'Tu culo es muy grande para reproducir este video';

// Opening an .mp4 directly normally shows the browser's own error when it fails.
// Serve a minimal player page at the same URL instead; the <video> it contains
// fetches the file as a non-navigation request, which passes through untouched.
const playerPage = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mesitas Azules - Movie Night</title>
  <style>
    html, body { margin: 0; height: 100%; background: black; }
    body { display: flex; align-items: center; justify-content: center; }
    video { max-width: 100%; max-height: 100%; }
    p { display: none; padding: 0 5%; color: white; font: 3rem sans-serif; text-align: center; }
    body.failed video { display: none; }
    body.failed p { display: block; }
  </style>
</head>
<body>
  <video controls autoplay playsinline></video>
  <p>${ERROR_TEXT}</p>
  <script>
    const video = document.querySelector('video');
    video.addEventListener('error', () => document.body.classList.add('failed'));
    video.src = location.href;
  </script>
</body>
</html>`;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.mode !== 'navigate' || !new URL(request.url).pathname.endsWith('.mp4')) return;

  event.respondWith(new Response(playerPage, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  }));
});
