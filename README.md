# jcooperkai.com

Personal site of Cooper Eckert (`jcooperkai`). A plain white page with black text: a short intro, an
empty projects page, an empty blog, and contact links.

## Local preview

Requires Node.js 22.13 or newer.

```bash
npm ci
npm run dev -- --port 3001
```

Then visit `http://localhost:3001/`.

## Checks

```bash
npm run lint
npm run typecheck
npm test
```

`npm test` does a production build and runs the rendered-page, worker and security tests.

After editing `app/resume/page.tsx`, regenerate the PDF with the dev server running:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer --print-to-pdf=public/assets/Cooper-Eckert-Resume.pdf http://localhost:3001/resume
```

## Site structure

- `app/site.tsx`: the shared header (JC logo, Blog, Projects, Contact, GitHub, X, photography link) and footer
- `app/page.tsx`: the landing page text
- `app/projects/page.tsx`: projects (empty for now)
- `app/blog/page.tsx`: the blog (empty for now)
- `app/resume/`, `app/privacy/`, `app/security-policy/`: the resume and policy pages (the policy pages render `public/*.txt`)
- `app/logo.tsx`: the JC logo as inline SVG
- `app/globals.css`: all styles
- `worker/index.ts`: Cloudflare Worker entry, response headers, read-back routes
- `worker/github.ts`: `/api/github`, the public GitHub contribution calendar (no longer shown on the site)
- `public/assets/`: logo, favicons, share image, and media from earlier versions of the site
- `SECURITY.md`: threat model, enforced boundaries and hosting-account checklist

## Shipping

Every change goes through a pull request. `main` is production (jcooperkai.com on Cloudflare,
`npm run deploy`).
