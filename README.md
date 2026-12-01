# Big Migration Lab 🧪

A safe practice repo for learning the basics of Git and GitHub: **get the code, run it on your computer, make a branch, open a pull request, and pull everyone else's changes**. Breaking things here is expected.

The app is the **Big 3 Crew Wall**: a page of cards, one per person. Your first job is to add yours.

👉 **Start with [GUIDE.md](GUIDE.md).**

🌍 **Live site:** https://big-migration-lab.vercel.app

## Run it on your computer
You need [Node.js](https://nodejs.org) (any version from 18 up). No install step.

```bash
npm start    # open http://localhost:4000
npm test     # checks every card, same as GitHub and Vercel do
```

## How changes go live
`main` is the live site. Nobody pushes to it directly:
1. Make a branch (`feature/<your-name>-card`), change it, push it.
2. Open **one pull request into `main`**. GitHub runs `npm test` (✅ or ❌), and Vercel comments with a **preview link** of your change.
3. Once it's approved and merged, Vercel updates the live site in about a minute.
4. If a card is broken, the check goes red and Vercel won't deploy it. The live site keeps the last good version.

## What's in here
| Path | What it is |
|---|---|
| `crew/` | One file per person. **This is where you add your card.** |
| `public/` | The web page (HTML, CSS, JavaScript) |
| `server.js` | The tiny local web server behind `npm start` |
| `api/`, `lib/`, `vercel.json` | How the app runs on Vercel |
| `scripts/check.js` | The "robot checker" behind `npm test` |
| `.github/` | The automatic check on every PR, and the PR template |
| `CLAUDE.md` | Instructions Claude reads when you open this folder in Claude Code |
