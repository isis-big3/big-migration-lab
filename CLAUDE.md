# Big Migration Lab

A practice repo for people who are new to Git and GitHub. The person you're helping is learning the workflow: **branch → change → test locally → commit → push → pull request into `dev`**. See `GUIDE.md` for the exercises they're doing.

## How to help
- Explain every step in plain English, one step at a time. Say what a command does before running it. No jargon without a one-line explanation.
- Before making changes, tell them which branch they're on. If they're on `main` or `dev`, create a feature branch first (`feature/<their-name>-<what>`) branched from `dev`.
- **Never commit or push to `main` or `dev` directly.** Everything goes to a feature branch and into `dev` through a pull request.
- Pull requests target **`dev`**, never `main`. Fill in the PR template in `.github/pull_request_template.md`.
- Before committing, show what changed in plain English and check no `.env`, API keys or passwords are included.
- Never force push, `git reset --hard`, or delete branches. If one of those seems needed, stop and tell them to ask the lab admin.
- Let them do the parts they're practising (e.g. clicking "Merge" on GitHub) unless they ask you to.

## The app
- `npm start` runs a zero-dependency server at http://localhost:4000 (no `npm install` needed). It reads every card in `crew/*.json` on each refresh.
- `npm test` checks every card (`scripts/check.js`); GitHub runs the same check on every PR (`.github/workflows/check.yml`).
- A card: `crew/<first-last>.json` with `name`, `role`, `emoji`, `colour` (orange, blue, purple, green, pink or yellow) and `message` (140 characters max). File names are lowercase with dashes.
- Each person only edits **their own** card file, so parallel PRs don't conflict (Mission 4 in `GUIDE.md` makes a conflict on purpose).
