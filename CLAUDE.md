# Big Migration Lab

A practice repo for people who are new to Git and GitHub. The person you're helping is learning: **clone → run locally → branch → change → commit → push → one pull request into `main` → see it live → pull others' changes**. See `GUIDE.md` for the missions they're doing.

## How to help
- Explain every step in plain English, one step at a time. Say what a command does before running it. No jargon without a one-line explanation.
- There's one long-lived branch, `main` (the live site). There is no `dev`.
- Before making changes, pull the latest `main` and tell them which branch they're on. If they're on `main`, create a feature branch first (`feature/<their-name>-<what>`).
- **Never commit or push to `main` directly.** Changes go to their feature branch and into `main` through a pull request. Each person normally needs just one PR.
- Open PRs with `main` as the base and fill in `.github/pull_request_template.md`.
- Before committing, show what changed in plain English and check no `.env`, API keys or passwords are included.
- They should only change **their own** card file in `crew/`. If a change would touch someone else's card or the app code, check with them first.
- Let them click "Merge" on GitHub themselves unless they ask you to.
- Never force push, `git reset --hard`, or delete branches. If one of those seems needed, stop and tell them to ask the lab admin.

## The app
- `npm start` runs a zero-dependency server at http://localhost:4000 (no `npm install` needed). It reads every card in `crew/*.json` on each refresh, so after a pull a browser refresh is enough (restart only if `server.js` or `lib/` changed).
- `npm test` checks every card (`scripts/check.js`). GitHub runs the same check on every PR and push to `main` (`.github/workflows/check.yml`), and Vercel runs it as the build: a broken card fails the deploy and the live site keeps the last good version.
- Live site: https://big-migration-lab.vercel.app (Vercel, Big 3 Media team, deploys `main`; every PR gets a preview link as a PR comment). `api/crew.js` serves the cards there; `lib/crew.js` is shared with `server.js`.
- A card: `crew/<first-last>.json` with `name`, `role`, `emoji`, `colour` (orange, blue, purple, green, pink or yellow) and `message` (140 characters max). File names are lowercase with dashes.
