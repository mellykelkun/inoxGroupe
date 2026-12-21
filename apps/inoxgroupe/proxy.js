const unavailablePage = `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex, nofollow" />
    <title>Immersion Core temporairement indisponible | INOX Technologies</title>
    <style>
      * { box-sizing: border-box; }
      body { min-height: 100vh; margin: 0; display: grid; place-items: center; padding: 24px; background: #edf6fc; color: #103956; font-family: Arial, Helvetica, sans-serif; }
      main { width: min(100%, 620px); padding: clamp(28px, 6vw, 56px); border: 1px solid #c9deed; border-radius: 22px; background: #fff; box-shadow: 0 20px 60px #10395612; }
      .marque { display: block; margin-bottom: 48px; color: #125e9c; font-size: 14px; font-weight: 800; letter-spacing: .08em; text-decoration: none; }
      h1 { margin: 0 0 20px; font-size: clamp(30px, 5vw, 44px); line-height: 1.12; }
      p { margin: 0 0 32px; color: #44647b; font-size: 17px; line-height: 1.6; }
      .retour { display: inline-block; padding: 14px 20px; border-radius: 10px; background: #1266d0; color: #fff; font-weight: 700; text-decoration: none; }
      .retour:hover, .retour:focus-visible { background: #0b4d9f; }
      .retour:focus-visible { outline: 3px solid #103956; outline-offset: 3px; }
    </style>
  </head>
  <body>
    <main>
      <a class="marque" href="/" aria-label="INOX Technologies, accueil">INOX TECHNOLOGIES</a>
      <h1>Immersion Core est temporairement indisponible</h1>
      <p>Vous pouvez continuer à consulter les solutions et services INOX Technologies.</p>
      <a class="retour" href="/">Retour à l’accueil</a>
    </main>
  </body>
</html>`;

export function proxy(request) {
  return new Response(request.method === "HEAD" ? null : unavailablePage, {
    status: 503,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export const config = {
  matcher: "/immersion-core/:path*",
};
