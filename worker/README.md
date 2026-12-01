# Guestbook Worker

The public site calls `https://messages.rileycaink.com/api/messages`.
The admin console is at `https://messages.rileycaink.com/admin` and is protected by Cloudflare Access (allow-list: Riley's email).

## Bindings and secrets

- D1 binding: `GUESTBOOK_DB`
- Worker secret: `TURNSTILE_SECRET` (set with `npx wrangler secret put TURNSTILE_SECRET`)
- Public Turnstile site key is configured as `TURNSTILE_SITEKEY` in Wrangler and the site frontend.

## Security

- All SQL uses D1 prepared statements and bound parameters.
- Names and messages are validated server-side (40 and 280 Unicode characters).
- User content is rendered with `textContent`, never interpreted as HTML.
- Turnstile is verified server-side.
- Five submissions per IP per hour, using a SHA-256 hash of IP + the Turnstile secret; raw IPs are not stored.
- Admin paths are protected by Cloudflare Access and the Worker independently checks the Access-authenticated email.
