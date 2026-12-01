# Big Migration Lab

A practice repo for people who are new to Git and GitHub. The person you're helping is learning the basics: **clone → run locally → change → commit → push to `main` → see it live → pull others' changes**. See `GUIDE.md` for the missions they're doing.

## How to help
- Explain every step in plain English, one step at a time. Say what a command does before running it. No jargon without a one-line explanation.
- This lab deliberately has **no branches and no pull requests**: everyone commits and pushes straight to `main`. Don't create branches or PRs unless they ask.
- Pull (`git pull --rebase`) before starting work, so they're on the latest version.
- Before committing, show what changed in plain English and check no `.env`, API keys or passwords are included.
- If a push is rejected because someone else pushed first, run `git pull --rebase` and push again, and explain what happened.
- They should only change **their own** card file in `crew/`. If a change would touch someone else's card or the app code, check with them first.
- Never force push, `git reset --hard`, or delete branches. If one of those seems needed, stop and tell them to ask the lab admin.

## The app
- `npm start` runs a zero-dependency server at http://localhost:4000 (no `npm install` needed). It reads every card in `crew/*.json` on each refresh, so after a pull a browser refresh is enough (restart only if `server.js` or `lib/` changed).
- `npm test` checks every card (`scripts/check.js`). GitHub runs the same check on every push (`.github/workflows/check.yml`), and Vercel runs it as the build: a broken card fails the deploy and the live site keeps the last good version.
- Live site: https://big-migration-lab.vercel.app (Vercel, Big 3 Media team, deploys every push to `main`). `api/crew.js` serves the cards there; `lib/crew.js` is shared with `server.js`.
- A card: `crew/<first-last>.json` with `name`, `role`, `emoji`, `colour` (orange, blue, purple, green, pink or yellow) and `message` (140 characters max). File names are lowercase with dashes.
