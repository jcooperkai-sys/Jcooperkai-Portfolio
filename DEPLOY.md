# Deploying jcooperkai.com

The site is live on Cloudflare as the worker `www`, on `jcooperkai.com`. Pages on `www.jcooperkai.com`
redirect to it. Static files still answer on `www`, because Cloudflare serves them before the worker runs;
the PDFs carry a canonical header that names their page on the bare domain. The `workers.dev` address serves the same worker with `noindex`. It needs no secrets or KV store.

Every change goes through a pull request. After merging to `main`:

```bash
npm ci
npm run lint && npm run typecheck && npm test
npx wrangler deployments list          # note the current version for rollback
env -u CLOUDFLARE_API_TOKEN npm run deploy
```

Unset `CLOUDFLARE_API_TOKEN` if your shell has one for another account; wrangler then uses its saved login.

Roll back with `npx wrangler rollback <version-id>`.

## Check the live site

- Every URL in `/sitemap.xml` returns 200 and names itself as canonical.
- `https://www.jcooperkai.com/resume` returns 301 to `https://jcooperkai.com/resume`.
- `POST /` returns 405, and no response sets a cookie.
