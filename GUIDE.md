# Big Migration Lab: your missions

You'll practise the same workflow we'll use for the new Big 3 website:

> **branch → change → test locally → commit & push → pull request into `dev` → review → merge**

You don't need to type Git commands. Open this folder in **Claude Code** and tell Claude what you want. The prompts below are ready to copy. Claude already knows the rules for this repo (they're in `CLAUDE.md`).

**Time:** about 30 minutes for Missions 1–3. Missions 4–5 are bonus.

**The sites** (no login needed):
- 🌍 Live site, built from `main`: https://big-migration-lab.vercel.app
- 🧪 Dev site, built from `dev`: https://big-migration-lab-git-dev-big-3-media-projects.vercel.app
- 🔍 Your own preview: every pull request gets one; Vercel posts the link as a comment on the PR.

---

## Before you start (once)
1. Accept the GitHub invite to the repo (check your email).
2. In Claude Code, start a new session on the **Big Migration Lab** repo, on the **`dev`** branch.
3. Say:
   > "Pull the latest changes from dev, then tell me in plain English which branch I'm on."

---

## Mission 1: Make your branch 🌿
A branch is your own copy to experiment in. Nothing you do here touches anyone else's work.

> "Create a branch called feature/&lt;your-first-name&gt;-card from dev and switch to it."

✅ **Done when** Claude confirms you're on `feature/<your-name>-card`.

---

## Mission 2: Add your card and test it locally 🧪
> "Add my card to the crew wall. Copy crew/example.json to crew/&lt;first-last&gt;.json. My name is ___, my role is ___, my emoji is ___, my colour is ___ (orange, blue, purple, green, pink or yellow) and my message is: ___"

Then test it on your own computer:

> "Start the app with npm start and give me the link."

Open **http://localhost:4000**. Can you see your card? Try changing your message or colour, save, and refresh the page.

Then run the robot reviewer:

> "Run npm test and explain the result."

✅ **Done when** you see your card in the browser and `npm test` says **"All cards look good!"**

---

## Mission 3: Save, upload, open a pull request 📬
> "Show me what you changed in plain English. Check there are no API keys or .env files. Then commit with a clear message and push to my feature branch. Do not push to main or dev."

> "Open a pull request from my feature branch into dev, and fill in the template."

On GitHub, open the PR link and look at:
- **Files changed**: exactly the lines you changed (green = added).
- **Checks**: the robot reviewer runs `npm test` for you. Wait for the green tick ✅.
- **Preview**: after a minute, Vercel comments on your PR with a **Visit Preview** link. Open it: that's your change online, before anyone has merged it.

Ask a reviewer (the lab admin, or a buddy) to approve it. Once approved, **you** click **Merge pull request** on GitHub.

✅ **Done when** your PR shows **Merged** and, a minute later, your card is on the [dev site](https://big-migration-lab-git-dev-big-3-media-projects.vercel.app). It reaches the [live site](https://big-migration-lab.vercel.app) when the lab admin merges `dev` into `main`.

---

## Bonus Mission 4: Break it, then undo it 💥
The most useful skill: undoing a mistake.

> "Make a new branch called feature/&lt;your-name&gt;-oops from dev. Change my card's colour to 'rainbow', commit and push it, and open a PR into dev."

Watch the **Checks** on the PR turn into a red ❌. Click **Details** to read why. Then:

> "Show me the recent commits on this branch and revert the one that broke it. Push the fix."

Watch the check turn green again. (Then close this PR without merging; it was only practice.)

✅ **Done when** you've seen red turn green.

---

## Bonus Mission 5: The merge conflict 🤝
Do this with a buddy. Each of you makes a branch from `dev` and changes the **same line** of `crew/example.json` (the `message`) to something different. Both open PRs into dev. The first one merges fine. The second one says **"This branch has conflicts"**.

> "My pull request has a merge conflict. Explain in plain English what each version says, and keep mine."

✅ **Done when** the second PR merges too.

---

## Golden rules
- **Never commit secrets.** Passwords, API keys and `.env` files never go in GitHub.
- **Never push to `main`.** Everything goes through a pull request.
- If Claude mentions **force push**, **reset** or **delete branch**: stop and ask the lab admin.

## Stuck?
Tell Claude exactly what you see ("The check has a red cross and says ...") and ask it to explain. Still stuck? Ask the lab admin.
