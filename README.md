# Big Migration Lab 🧪

A safe practice repo for learning how we change apps at Big 3: **make a branch, test it on your own computer, open a pull request**. Breaking things here is expected.

The app is the **Big 3 Crew Wall**: a page of cards, one per person. Your first job is to add yours.

👉 **Start with [GUIDE.md](GUIDE.md).**

## Run it on your computer
You need [Node.js](https://nodejs.org) (any version from 18 up). No install step.

```bash
npm start    # open http://localhost:4000
npm test     # checks every card, same as GitHub does on your PR
```

## What's in here
| Path | What it is |
|---|---|
| `crew/` | One file per person. **This is where you add your card.** |
| `public/` | The web page (HTML, CSS, JavaScript) |
| `server.js` | The tiny local web server behind `npm start` |
| `scripts/check.js` | The "robot reviewer" behind `npm test` |
| `.github/` | The automatic check on pull requests, and the PR template |
| `CLAUDE.md` | Instructions Claude reads when you open this folder in Claude Code |

## Links
| | |
|---|---|
| 🌍 **Live site** (`main`) | https://big-migration-lab.vercel.app |
| 🧪 **Dev site** (`dev`) | https://big-migration-lab-git-dev-big-3-media-projects.vercel.app |
| 🔍 **Your PR's preview** | Vercel posts it as a comment on your pull request |

## Deploys (Vercel)
Vercel watches this repo. You never deploy by hand:
- **Every pull request** gets its own **preview link** (Vercel posts it as a comment on the PR). Open it to see your change online before it's merged.
- **`dev`** has its own preview link: the "dev server" for testing everything together.
- **`main`** is the live site. It only updates when a PR from `dev` into `main` is merged.
- Vercel runs `npm test` first. If a card is broken, the deploy fails and the live site stays as it was.

## Branches
- `main`: the "live" version. Only changes through an approved PR from `dev`.
- `dev`: where finished work is tested together. **Your PRs go here.**
- `feature/...`: your own branch for each change.
