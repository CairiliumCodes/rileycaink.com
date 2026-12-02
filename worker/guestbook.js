const SITE_ORIGIN = "https://rileycaink.com";
const ADMIN_EMAIL = "rileycaink@gmail.com";
const MAX_MESSAGE_LENGTH = 280;

function json(data, status = 200, origin = SITE_ORIGIN) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Vary": "Origin",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

function allowedOrigin(request) {
  const origin = request.headers.get("Origin");
  return origin === SITE_ORIGIN || origin === "https://www.rileycaink.com" || origin === "https://messages.rileycaink.com" ? origin : null;
}

async function sha256(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map(x => x.toString(16).padStart(2, "0")).join("");
}

function isAdmin(request) {
  // Cloudflare Access protects /admin* and injects this identity header after login.
  return request.headers.get("Cf-Access-Authenticated-User-Email") === ADMIN_EMAIL;
}

function adminPage() {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#020502"><link rel="icon" type="image/svg+xml" href="/favicon.svg?v=20261202"><link rel="alternate icon" type="image/png" href="/favicon.png?v=20261202"><link rel="shortcut icon" href="/favicon.ico?v=20261202"><title>RILEY // MESSAGE ADMIN</title>
<style>
:root{color-scheme:dark;--g:#75ff75;--dim:#43c943;--dark:#28632c}
*{box-sizing:border-box}body{margin:0;padding:28px;background:radial-gradient(ellipse at center,#102010,#050a05 55%,#010201);color:var(--g);font:22px "Courier New",monospace;min-height:100vh}
main{max-width:850px;margin:5vh auto;border:1px solid var(--dark);background:#020802dd;padding:26px;box-shadow:0 0 35px #37ff371c}
h1{font-size:clamp(18px,4vw,28px);letter-spacing:2px;text-shadow:0 0 10px var(--g)}p,.muted{color:var(--dim)}
button{font:inherit;color:var(--g);background:#020502;border:1px solid var(--dark);padding:10px;cursor:pointer}button:hover{border-color:var(--g);box-shadow:0 0 10px #75ff7540}
.message{border-top:1px solid var(--dark);padding:14px 0;display:flex;flex-direction:column;gap:12px;align-items:stretch}.message p{margin:6px 0;color:var(--g);overflow-wrap:anywhere}.message small{color:var(--dim)}.pseudonym-input{width:100%;max-width:420px;padding:8px;background:#010401;color:var(--g);border:1px solid var(--dark);font:inherit;font-size:16px}.message label{font-size:13px;color:var(--dim)}.message-controls{display:flex;justify-content:flex-end;align-items:center;gap:8px;flex-wrap:wrap;width:100%}.message-controls button{flex:0 0 auto}.visibility{white-space:nowrap}.delete{color:#ff8585;border-color:#773333;white-space:nowrap}.top{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
</style></head><body><main><div class="top"><h1>RILEYCAINK.COM // MESSAGE ADMIN</h1><span class="muted">ACCESS GRANTED</span></div>
<p>INCOMING TRANSMISSIONS. Delete anything that deserves to be ejected into the digital sun.</p>
<div class="top"><h2>GUESTBOOK ARCHIVE</h2><button id="refresh">[ REFRESH ]</button></div><p id="status" role="status" class="muted">CONNECTING...</p><div id="messages"></div>
</main><script>
const status=document.getElementById("status"),list=document.getElementById("messages");
async function load(){status.textContent="FETCHING MESSAGES...";try{const r=await fetch("/admin/api/messages",{cache:"no-store"});if(!r.ok)throw new Error("ACCESS DENIED OR SERVER ERROR");const data=await r.json();list.replaceChildren();for(const m of data.messages){
const item=document.createElement("article");item.className="message";
const body=document.createElement("div"),title=document.createElement("strong"),msg=document.createElement("p"),date=document.createElement("small");
title.textContent="ORIGINAL NAME: "+m.name;msg.textContent=m.message;date.textContent=m.created_at;body.append(title,msg,date);
const aliasLabel=document.createElement("label");aliasLabel.textContent="PUBLIC PSEUDONYM (LEAVE BLANK TO USE ORIGINAL/HIDDEN SETTING)";
const alias=document.createElement("input");alias.className="pseudonym-input";alias.maxLength=40;alias.value=m.pseudonym||"";alias.placeholder="No pseudonym assigned";body.append(aliasLabel,alias);
const controls=document.createElement("div");controls.className="message-controls";
const visibility=document.createElement("button");visibility.className="visibility";visibility.textContent=m.is_hidden?"[ UNHIDE NAME ]":"[ HIDE NAME ]";
visibility.title=m.is_hidden?"Make the sender name public":"Make the sender name anonymous";
visibility.addEventListener("click",async()=>{visibility.disabled=true;try{const v=await fetch("/admin/api/messages/"+m.id+"/visibility",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hidden:!Boolean(m.is_hidden)})});if(!v.ok)throw new Error("VISIBILITY UPDATE FAILED");await load()}catch(e){status.textContent=e.message;visibility.disabled=false}});
const del=document.createElement("button");del.className="delete";del.textContent="[ DELETE ]";
del.addEventListener("click",async()=>{if(!confirm("Permanently delete this message?"))return;const d=await fetch("/admin/api/messages/"+m.id,{method:"DELETE"});if(d.ok){item.remove();status.textContent="MESSAGE DELETED."}else status.textContent="DELETE FAILED."});
const saveAlias=document.createElement("button");saveAlias.textContent="[ SAVE NAME ]";
saveAlias.addEventListener("click",async()=>{saveAlias.disabled=true;try{const a=await fetch("/admin/api/messages/"+m.id+"/pseudonym",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pseudonym:alias.value})});if(!a.ok)throw new Error("NAME UPDATE FAILED");status.textContent="PUBLIC NAME UPDATED.";await load()}catch(e){status.textContent=e.message;saveAlias.disabled=false}});
controls.append(saveAlias,visibility,del);item.append(body,controls);list.append(item)}status.textContent=data.messages.length+" MESSAGE(S) LOADED. HIDDEN NAMES ARE NOT PUBLIC."}catch(e){status.textContent=e.message}}
document.getElementById("refresh").addEventListener("click",load);load();
</script></body></html>`;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/" && request.method === "GET") {
      return Response.redirect(new URL("/admin", url.origin), 302);
    }
    if (url.pathname === "/admin" && request.method === "GET") {
      if (!isAdmin(request)) return new Response("UNAUTHORISED", {status:401});
      return new Response(adminPage(), { headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "no-referrer",
        "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'"
      }});
    }
    if (url.pathname === "/favicon.png") { const bytes = Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABfUlEQVR42u2bPQ6DMAyFIWo7c4cOvVCvwI7EOZDYuUIv1KF3YO7STkgoAmJih8TheQUivw//hCSU5mp+xYnNFCc3AAAAAAAAAAAAAAAAADirXag3tt9Wnbju1slEgEbxVL9NruKp/pdbn8P2w33VqxHejA0pHUyO4pf8XYsE4zOYVghogwDAmAfYdn8+khPzeb0RAYdFgA9t1AAAAAAAyBbAMA5JjBEFwOQ4R4DEGFEA2A77CJAYI5kaUFc1O+z3jhENgO28NvEsADmI9wYQIkdjiPcGYDvLffuxxItFwJ6ISEm8WASkPNEJVgRtCC5xqRQ90TZIhZCq+KJgLIhsvem5OAnx9hr/kvmuXLNngq6OwO0YKqbCk6g1ca7rWaSASxxHfMiNGSyIAIBQFU7RKH6vArC3k7VBoG6Pl67j8toPSGyJJ6UA5ZyNVvHkGqAVAsXv8qg/RuaptOUY9T60QQAAAAAAAAEL2gUkJ1GhOgJSACmAX2eRAgAAACe2P6iVlSESGr25AAAAAElFTkSuQmCC"), c => c.charCodeAt(0)); return new Response(bytes, {headers:{"Content-Type":"image/png","Cache-Control":"public, max-age=86400","X-Content-Type-Options":"nosniff"}}); }
    if (url.pathname === "/favicon.svg") return new Response("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><rect width=\"64\" height=\"64\" rx=\"13\" fill=\"#020502\"/><g stroke=\"#75ff75\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11 13h42a5 5 0 0 1 5 5v27a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5V18a5 5 0 0 1 5-5Z\" fill=\"#071107\"/><path d=\"M20 57h24M25 50v7m14-7v7M14 21h36\" fill=\"none\"/></g><g fill=\"none\" stroke=\"#a0ffa0\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m22 29-7 6 7 6m8 0 7-12M43 41h7\"/></g></svg>", { headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=86400", "X-Content-Type-Options": "nosniff" } });
    if (url.pathname === "/favicon.ico") return Response.redirect(new URL("/favicon.svg", url.origin), 302);
    const origin = allowedOrigin(request);
    if (request.method === "OPTIONS") {
      if (!origin) return new Response(null, { status: 403 });
      return new Response(null, { status: 204, headers: {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
        "Access-Control-Max-Age": "86400",
        "Vary": "Origin"
      }});
    }
    if (url.pathname === "/api/messages" && request.method === "GET") {
      if (!origin) return json({error:"Origin not allowed."},403);
      const rows = await env.GUESTBOOK_DB.prepare(
        "SELECT id, CASE WHEN pseudonym IS NOT NULL AND pseudonym != '' THEN pseudonym WHEN is_hidden = 0 THEN name ELSE NULL END AS name, message, created_at FROM messages ORDER BY id DESC LIMIT 30"
      ).all();
      const reactions = await env.GUESTBOOK_DB.prepare(
        "SELECT message_id, emoji, COUNT(*) AS count FROM reactions WHERE message_id IN (SELECT id FROM messages ORDER BY id DESC LIMIT 30) GROUP BY message_id, emoji ORDER BY count DESC"
      ).all();
      const byMessage = {};
      for (const reaction of (reactions.results || [])) {
        (byMessage[reaction.message_id] ||= []).push({ emoji: reaction.emoji, count: reaction.count });
      }
      return json({ messages: rows.results || [], reactions: byMessage }, 200, origin);
    }
    if (url.pathname === "/api/messages" && request.method === "POST") {
      if (!origin) return json({error:"Origin not allowed."},403);
      const raw = await request.text();
      if (new TextEncoder().encode(raw).length > 12000) return json({ error: "Message too large." }, 413, origin);
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const ipHash = await sha256(env.TURNSTILE_SECRET + ":" + ip);
      const now = Math.floor(Date.now() / 1000);
      const rate = await env.GUESTBOOK_DB.prepare(
        "INSERT INTO rate_limits (ip_hash, window_start, count) VALUES (?, ?, 1) ON CONFLICT(ip_hash) DO UPDATE SET count = CASE WHEN ? - window_start >= 3600 THEN 1 ELSE count + 1 END, window_start = CASE WHEN ? - window_start >= 3600 THEN ? ELSE window_start END RETURNING count"
      ).bind(ipHash, now, now, now, now).first();
      if (rate && rate.count > 5) return json({ error: "Too many messages. Please try again later." }, 429, origin);
      try {
        const body = JSON.parse(raw);
        const name = typeof body.name === "string" ? body.name.trim().replace(/[\u0000-\u001f\u007f]/g, "") : "";
        const message = typeof body.message === "string" ? body.message.trim().replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "") : "";
        const token = typeof body.turnstileToken === "string" ? body.turnstileToken : "";
        if (!name || Array.from(name).length > 40) return json({ error: "Name must be 1–40 characters." }, 400, origin);
        if (!message || Array.from(message).length > MAX_MESSAGE_LENGTH) return json({ error: "Message must be 1–280 characters." }, 400, origin);
        if (!env.TURNSTILE_SECRET || !token) return json({ error: "Bot protection is not configured yet." }, 503, origin);
        const form = new FormData();
        form.append("secret", env.TURNSTILE_SECRET);
        form.append("response", token);
        if (ip !== "unknown") form.append("remoteip", ip);
        const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {method:"POST",body:form});
        const result = verification.ok ? await verification.json() : {success:false};
        if (result.success !== true || result.hostname !== "rileycaink.com") return json({ error: "Bot check failed. Please try again." }, 400, origin);
        const inserted = await env.GUESTBOOK_DB.prepare(
          "INSERT INTO messages (name, message, is_hidden) VALUES (?, ?, 0) RETURNING id, name, message, created_at"
        ).bind(name, message).first();
        // Notify for every submission, including messages using the owner's own name.
        ctx.waitUntil((async () => {
          try {
            await env.EMAIL.send({
              from: { email: "guestbook@rileycaink.com", name: "Guestbook" },
              to: ADMIN_EMAIL,
              subject: "📡 New transmission received | rileycaink.com",
              text: `Incoming signal detected from guestbook

Visitor: ${name}

Message: ${message}

Investigate the payload here:
https://messages.rileycaink.com/admin
`
            });
          } catch (error) {
            console.error("Guestbook notification email failed:", error?.code || "UNKNOWN", error?.message || error);
          }
        })());
        await env.GUESTBOOK_DB.prepare("DELETE FROM rate_limits WHERE window_start < ?").bind(now - 172800).run();
        // New posts show their submitted names publicly by default. Admins can still hide them individually.
        return json({ message: { id: inserted.id, name: inserted.name, message: inserted.message, created_at: inserted.created_at } }, 201, origin);
      } catch {
        return json({ error: "Invalid request." }, 400, origin);
      }
    }
    const reactionMatch = url.pathname.match(/^\/api\/messages\/(\d+)\/reactions$/);
    if (reactionMatch && request.method === "POST") {
      if (!origin) return json({error:"Origin not allowed."},403);
      let body;
      try { body = await request.json(); } catch { return json({error:"Invalid request."},400,origin); }
      const clientId = typeof body.clientId === "string" ? body.clientId : "";
      const emoji = typeof body.emoji === "string" ? body.emoji.trim() : "";
      const segments = emoji && typeof Intl.Segmenter === "function" ? [...new Intl.Segmenter(undefined,{granularity:"grapheme"}).segment(emoji)] : [];
      if (clientId.length < 16 || clientId.length > 128) return json({error:"Invalid reaction client."},400,origin);
      if (!emoji || Array.from(emoji).length > 16 || segments.length !== 1 || !/(?:\p{Extended_Pictographic}|\p{Regional_Indicator}|\uFE0F|\u20E3)/u.test(emoji)) return json({error:"Choose one emoji."},400,origin);
      const messageId = Number(reactionMatch[1]);
      const exists = await env.GUESTBOOK_DB.prepare("SELECT id FROM messages WHERE id = ?").bind(messageId).first();
      if (!exists) return json({error:"Message not found."},404,origin);
      const clientHash = await sha256(clientId);
      const removed = await env.GUESTBOOK_DB.prepare("DELETE FROM reactions WHERE message_id = ? AND client_hash = ? AND emoji = ?").bind(messageId,clientHash,emoji).run();
      let active = false;
      if (!removed.meta?.changes) {
        await env.GUESTBOOK_DB.prepare("INSERT INTO reactions (message_id, client_hash, emoji) VALUES (?, ?, ?)").bind(messageId,clientHash,emoji).run();
        active = true;
      }
      const totals = await env.GUESTBOOK_DB.prepare("SELECT emoji, COUNT(*) AS count FROM reactions WHERE message_id = ? GROUP BY emoji ORDER BY count DESC").bind(messageId).all();
      return json({active,reactions:totals.results||[]},200,origin);
    }
    if (url.pathname === "/admin/api/messages" && request.method === "GET") {
      if (!isAdmin(request)) return json({error:"Unauthorised."},401,"https://messages.rileycaink.com");
      const rows = await env.GUESTBOOK_DB.prepare(
        "SELECT id, name, pseudonym, message, created_at, is_hidden FROM messages ORDER BY id DESC LIMIT 500"
      ).all();
      return json({ messages: rows.results || [] }, 200, "https://messages.rileycaink.com");
    }
    const pseudonymMatch = url.pathname.match(/^\/admin\/api\/messages\/(\d+)\/pseudonym$/);
    if (pseudonymMatch && request.method === "POST") {
      if (!isAdmin(request)) return json({error:"Unauthorised."},401,"https://messages.rileycaink.com");
      let body;
      try { body = await request.json(); } catch { return json({error:"Invalid request."},400,"https://messages.rileycaink.com"); }
      if (typeof body.pseudonym !== "string") return json({error:"Pseudonym must be text."},400,"https://messages.rileycaink.com");
      const pseudonym = body.pseudonym.trim().replace(/[\u0000-\u001f\u007f]/g, "");
      if (Array.from(pseudonym).length > 40) return json({error:"Pseudonym must be 0–40 characters."},400,"https://messages.rileycaink.com");
      const result = await env.GUESTBOOK_DB.prepare("UPDATE messages SET pseudonym = ? WHERE id = ? RETURNING id, pseudonym").bind(pseudonym || null, Number(pseudonymMatch[1])).first();
      if (!result) return json({error:"Message not found."},404,"https://messages.rileycaink.com");
      return json({updated:true,message:result},200,"https://messages.rileycaink.com");
    }
    const visibilityMatch = url.pathname.match(/^\/admin\/api\/messages\/(\d+)\/visibility$/);
    if (visibilityMatch && request.method === "POST") {
      if (!isAdmin(request)) return json({error:"Unauthorised."},401,"https://messages.rileycaink.com");
      let body;
      try { body = await request.json(); } catch { return json({error:"Invalid request."},400,"https://messages.rileycaink.com"); }
      if (typeof body.hidden !== "boolean") return json({error:"Hidden must be true or false."},400,"https://messages.rileycaink.com");
      const result = await env.GUESTBOOK_DB.prepare("UPDATE messages SET is_hidden = ? WHERE id = ? RETURNING id, is_hidden").bind(body.hidden ? 1 : 0, Number(visibilityMatch[1])).first();
      if (!result) return json({error:"Message not found."},404,"https://messages.rileycaink.com");
      return json({ updated: true, message: result },200,"https://messages.rileycaink.com");
    }
    const deleteMatch = url.pathname.match(/^\/admin\/api\/messages\/(\d+)$/);
    if (deleteMatch && request.method === "DELETE") {
      if (!isAdmin(request)) return json({error:"Unauthorised."},401,"https://messages.rileycaink.com");
      const messageId = Number(deleteMatch[1]);
      await env.GUESTBOOK_DB.prepare("DELETE FROM reactions WHERE message_id = ?").bind(messageId).run();
      await env.GUESTBOOK_DB.prepare("DELETE FROM messages WHERE id = ?").bind(messageId).run();
      return json({ deleted: true }, 200, "https://messages.rileycaink.com");
    }
    return new Response("NOT FOUND", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
};