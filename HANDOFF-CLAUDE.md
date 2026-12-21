# Handoff notes

The 1996-style "AI Lab" design this file used to describe is retired (branch `legacy-1996-design`).
The current site is described in `README.md`; security boundaries are in `SECURITY.md`.

## Owner facts

- Name: Cooper Eckert
- Handle: `jcooperkai`
- Location shown on the site: Florida, USA
- Email: `jcooperkai@gmail.com`
- X: `https://x.com/jcooperkai`
- GitHub: `https://github.com/jcooperkai-sys`

## Design decisions to keep (redesign of 2026-12-21)

- White background, black text, one link blue (`#0000ee`) used only for inline links such as Hyperlapse.
- The black JC logo sits top left and links home. The favicon is the inverse: black JC on a white tile.
- Header order: Blog, Projects, Contact, then GitHub, X and a camera icon that links to photos.jcooperkai.com.
- No projects on the landing page. `/projects` is empty ("Nothing here yet.") at Cooper's request, 2026-12-21.
- System fonts only, so nothing blocks first paint. No third-party requests from the browser.
- No animation and no client-side JavaScript components.

## Rules that still apply

- Do not upgrade `vinext` casually. Upgrade in a branch and repeat build, header and browser checks.
- Do not use an in-memory counter as rate limiting. Use the Cloudflare Rate Limiting binding.
- Never save credentials in a file, command history, documentation or Git configuration.
- No code or content license has been chosen for the research files. Do not assign one without Cooper.
