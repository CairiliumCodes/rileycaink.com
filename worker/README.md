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

## Pseudonyms and emoji reactions

Before deploying the updated Worker, apply the one-time D1 schema change from the repository root:

```sh
cd worker
npx wrangler d1 execute rileycaink_guestbook --remote --file=add-pseudonyms-reactions.sql
npx wrangler deploy
```

The migration adds an optional `pseudonym` column while leaving the submitted `name` untouched, plus a `reactions` table. Run the SQL file only once against this existing database.

Pseudonyms are per-message overrides: the admin console always retains the original submitted name and can clear an override to restore the existing hide/reveal behaviour. Public visitors never receive the original name unless the admin has explicitly made it visible.

Emoji reactions use a random browser-local identifier solely to let that browser toggle its own reactions. No account or submitted name is linked to reactions. The Worker stores a hash of that identifier, not the identifier itself.
