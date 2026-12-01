const ERROR_PAGE = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<meta name=\"theme-color\" content=\"#020502\">\n<title>404 | Caink Systems</title>\n<link rel=\"icon\" type=\"image/svg+xml\" href=\"/favicon.svg\">\n<style>\n:root{color-scheme:dark;--green:#75ff75;--dim:#43c943;--dark:#28632c}\n*{box-sizing:border-box}html,body{min-height:100%;margin:0}\nbody{min-height:100vh;background:radial-gradient(ellipse at center,#102010 0%,#050a05 48%,#010201 100%);color:var(--green);font-family:\"Courier New\",monospace;display:grid;place-items:center;padding:24px;overflow-x:hidden}\nbody:before{content:\"\";position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(to bottom,transparent 0 2px,#0002 3px,transparent 4px);z-index:2}\nbody:after{content:\"\";position:fixed;inset:0;pointer-events:none;box-shadow:inset 0 0 130px #000b;z-index:2}\n.screen{width:min(900px,100%);min-height:560px;border:1px solid #43c94388;border-radius:22px/16px;background:#020802dd;box-shadow:0 0 24px #28ff2818,inset 0 0 40px #28ff280c;padding:clamp(22px,5vw,48px);position:relative}\n.top{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;color:var(--dim);font-size:13px;letter-spacing:2px}\n.dot{color:var(--green);text-shadow:0 0 9px var(--green)}\n.rule{border-top:1px solid var(--dark);margin:24px 0}\nh1{font-size:clamp(36px,8vw,76px);line-height:1;margin:45px 0 14px;letter-spacing:-4px;text-shadow:0 0 5px #a0ffa0,0 0 22px #55ff5580}\n.code{font-size:clamp(18px,3vw,25px);color:var(--dim);letter-spacing:2px}\n.message{font-size:clamp(18px,2.5vw,23px);line-height:1.6;max-width:680px;margin:34px 0}\n.details{border-left:2px solid var(--dark);padding:10px 16px;color:var(--dim);font-size:16px;line-height:1.8;overflow-wrap:anywhere}\n.details span{color:var(--green)}\n.prompt{margin:34px 0 12px;color:var(--dim);font-size:15px}\n.home{display:inline-block;margin-top:12px;padding:15px 20px;border:1px solid var(--green-dark,#28632c);background:#061006;color:var(--green);text-decoration:none;font-weight:bold;letter-spacing:2px;box-shadow:0 0 12px #75ff7515}\n.home:hover,.home:focus-visible{outline:1px solid var(--green);box-shadow:0 0 16px #75ff7544}\n.foot{position:absolute;bottom:22px;left:clamp(22px,5vw,48px);right:clamp(22px,5vw,48px);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:var(--dark);font-size:11px;letter-spacing:1px}\n@media(max-width:520px){.screen{min-height:620px}.foot{position:static;margin-top:48px}h1{letter-spacing:-2px}}\n@media(prefers-reduced-motion:no-preference){.screen{animation:boot .5s ease-out}@keyframes boot{from{opacity:0;transform:scale(.99)}to{opacity:1;transform:scale(1)}}}\n</style>\n</head>\n<body>\n<main class=\"screen\">\n  <div class=\"top\"><span>CAINK SYSTEMS // NETWORK OPERATIONS</span><span class=\"dot\">● SYSTEM OPERATIONAL*</span></div>\n  <div class=\"rule\"></div>\n  <h1>404</h1>\n  <div class=\"code\">DESTINATION NOT FOUND</div>\n  <p class=\"message\">The requested resource has either been moved, deleted, or was never approved by management. We regret that all three possibilities remain under investigation.</p>\n  <div class=\"details\">\n    REQUESTED HOST: <span id=\"host\">CHECKING...</span><br>\n    REQUESTED PATH: <span id=\"path\">CHECKING...</span><br>\n    INCIDENT STATUS: <span>FILED IN THE WRONG CABINET</span>\n  </div>\n  <p class=\"prompt\">C:\\CAINK\\SYSTEMS&gt; RETURN TO A KNOWN WORKING LOCATION?</p>\n  <a class=\"home\" href=\"https://rileycaink.com/\">[ TAKE ME TO THE HOMEPAGE ]</a>\n  <div class=\"foot\"><span>© CAINK SYSTEMS</span><span>* OPERATIONAL STATUS NOT INDEPENDENTLY VERIFIED</span></div>\n</main>\n<script>\ndocument.getElementById(\"host\").textContent=location.host;\ndocument.getElementById(\"path\").textContent=location.pathname;\n</script>\n</body>\n</html>";
const FAVICON_PNG = "iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABfUlEQVR42u2bPQ6DMAyFIWo7c4cOvVCvwI7EOZDYuUIv1KF3YO7STkgoAmJih8TheQUivw//hCSU5mp+xYnNFCc3AAAAAAAAAAAAAAAAADirXag3tt9Wnbju1slEgEbxVL9NruKp/pdbn8P2w33VqxHejA0pHUyO4pf8XYsE4zOYVghogwDAmAfYdn8+khPzeb0RAYdFgA9t1AAAAAAAyBbAMA5JjBEFwOQ4R4DEGFEA2A77CJAYI5kaUFc1O+z3jhENgO28NvEsADmI9wYQIkdjiPcGYDvLffuxxItFwJ6ISEm8WASkPNEJVgRtCC5xqRQ90TZIhZCq+KJgLIhsvem5OAnx9hr/kvmuXLNngq6OwO0YKqbCk6g1ca7rWaSASxxHfMiNGSyIAIBQFU7RKH6vArC3k7VBoG6Pl67j8toPSGyJJ6UA5ZyNVvHkGqAVAsXv8qg/RuaptOUY9T60QQAAAAAAAAEL2gUkJ1GhOgJSACmAX2eRAgAAACe2P6iVlSESGr25AAAAAElFTkSuQmCC";
const FAVICON = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\">\n  <defs>\n    <filter id=\"glow\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\">\n      <feGaussianBlur stdDeviation=\"1.8\" result=\"blur\"/>\n      <feMerge><feMergeNode in=\"blur\"/><feMergeNode in=\"SourceGraphic\"/></feMerge>\n    </filter>\n    <linearGradient id=\"glass\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#102110\"/><stop offset=\"1\" stop-color=\"#030803\"/>\n    </linearGradient>\n  </defs>\n  <rect width=\"64\" height=\"64\" rx=\"13\" fill=\"#020502\"/>\n  <g stroke=\"#75ff75\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M11 13h42a5 5 0 0 1 5 5v27a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5V18a5 5 0 0 1 5-5Z\" fill=\"url(#glass)\"/>\n    <path d=\"M20 57h24M25 50v7m14-7v7\" fill=\"none\"/>\n    <path d=\"M14 21h36\" stroke=\"#28632c\" stroke-width=\"1.5\"/>\n  </g>\n  <g fill=\"none\" stroke=\"#a0ffa0\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#glow)\">\n    <path d=\"m22 29-7 6 7 6m8 0 7-12\"/>\n  </g>\n  <path d=\"M43 41h7\" stroke=\"#75ff75\" stroke-width=\"3\" filter=\"url(#glow)\"/>\n</svg>";
const MAINTENANCE_PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#020502"><meta name="robots" content="noindex,nofollow">
<title>503 | Caink Systems</title>
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<style>
:root{color-scheme:dark;--g:#75ff75;--d:#43c943;--line:#28632c}
*{box-sizing:border-box}html,body{min-height:100%;margin:0}
body{min-height:100vh;background:radial-gradient(ellipse at center,#102010 0%,#050a05 48%,#010201 100%);color:var(--g);font-family:"Courier New",monospace;display:grid;place-items:center;padding:24px}
body:before{content:"";position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(to bottom,transparent 0 2px,#0002 3px,transparent 4px)}
main{width:min(850px,100%);border:1px solid #43c94388;border-radius:18px;background:#020802ed;box-shadow:0 0 28px #28ff2820,inset 0 0 40px #28ff280c;padding:clamp(24px,5vw,52px);position:relative}
header{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:var(--d);font-size:12px;letter-spacing:2px}
hr{border:0;border-top:1px solid var(--line);margin:24px 0}
h1{font-size:clamp(38px,8vw,76px);line-height:1;margin:44px 0 12px;letter-spacing:-3px;text-shadow:0 0 8px #75ff75}
.sub{color:var(--d);letter-spacing:2px;font-size:clamp(16px,3vw,22px)}
p{font-size:18px;line-height:1.7;max-width:650px}
.info{border-left:2px solid var(--line);padding:10px 16px;color:var(--d);line-height:1.8;font-size:14px}
.actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:30px}
a,button{font:inherit;color:var(--g);background:#061006;border:1px solid var(--line);padding:14px 18px;text-decoration:none;cursor:pointer;letter-spacing:1px}
a:hover,button:hover{border-color:var(--g);box-shadow:0 0 14px #75ff7533}
footer{margin-top:40px;color:var(--line);font-size:11px;letter-spacing:1px}
</style>
</head>
<body><main>
<header><span>CAINK SYSTEMS // NETWORK OPERATIONS</span><span>● TEMPORARY INTERRUPTION</span></header>
<hr><h1>SYSTEM REBOOTING</h1><div class="sub">THE SITE IS TEMPORARILY UNAVAILABLE</div>
<p>A new deployment is being brought online, or the server has briefly stopped responding. Your request has not been lost. Give it a moment, then try again.</p>
<div class="info">STATUS: RECOVERY IN PROGRESS<br>INCIDENT: TRANSIENT ORIGIN FAILURE<br>NEXT ACTION: RETRY IN A FEW SECONDS</div>
<div class="actions"><button type="button" onclick="location.reload()">[ RETRY CONNECTION ]</button><a href="https://rileycaink.com/">[ HOMEPAGE ]</a></div>
<footer>© CAINK SYSTEMS // PLEASE STAND BY</footer>
</main><script>setTimeout(()=>location.reload(),15000)</script></body></html>`;

function brandedError(request) {
  const headers = new Headers({
    "content-type": "text/html; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff"
  });
  return new Response(ERROR_PAGE, { status: 404, headers });
}

function faviconPng() {
  const bytes = Uint8Array.from(atob(FAVICON_PNG), c => c.charCodeAt(0));
  return new Response(bytes, { headers: { "content-type": "image/png", "cache-control": "public, max-age=86400", "x-content-type-options": "nosniff" } });
}

function favicon() {
  return new Response(FAVICON, {
    headers: {
      "content-type": "image/svg+xml",
      "cache-control": "public, max-age=86400",
      "x-content-type-options": "nosniff"
    }
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();

    if (url.pathname === "/favicon.png") return faviconPng();

    if (url.pathname === "/favicon.svg") {
      return favicon();
    }

    if (url.pathname === "/favicon.ico") {
      return Response.redirect(new URL("/favicon.svg", url.origin), 302);
    }

    if (host === "pve.rileycaink.com" || host === "messages.rileycaink.com") {
      return fetch(request);
    }


    if (host === "www.rileycaink.com" || host === "rileycaink.com") {
      try {
        // Do not automatically follow redirects: an upstream l.ink redirect is a
        // failure mode, not a destination we want visitors to leave the site for.
        const upstream = await fetch(request, { redirect: "manual" });
        const location = upstream.headers.get("location");
        if (location) {
          try {
            const target = new URL(location, url);
            if (target.hostname === "l.ink" || target.hostname.endsWith(".l.ink")) {
              return new Response(MAINTENANCE_PAGE, {
                status: 503,
                headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "retry-after": "15", "x-content-type-options": "nosniff" }
              });
            }
          } catch {}
        }
        if (upstream.status >= 500 || (upstream.status === 404 && url.pathname === "/")) {
          return new Response(MAINTENANCE_PAGE, {
            status: 503,
            headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "retry-after": "15", "x-content-type-options": "nosniff" }
          });
        }
        if (upstream.status === 404) return brandedError(request);
        return upstream;
      } catch (error) {
        return new Response(MAINTENANCE_PAGE, {
          status: 503,
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "retry-after": "15", "x-content-type-options": "nosniff" }
        });
      }
    }

    return brandedError(request);
  }
};