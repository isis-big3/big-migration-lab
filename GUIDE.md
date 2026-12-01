# Big Migration Lab: your missions

You'll practise how we change apps at Big 3:

> **get the code → run it on your computer → make a branch → change it → push → one pull request into `main` → see it live → pull everyone else's changes**

You don't need to type Git commands. Open **Claude Code** and tell Claude what you want. The prompts below are ready to copy. Claude already knows the rules for this repo (they're in `CLAUDE.md`).

**Time:** about 30 minutes. Mission 7 is a bonus.

**The live site** (no login needed): https://big-migration-lab.vercel.app
It updates by itself about a minute after a pull request is merged into `main`.

---

## Before you start (once)
1. Accept the GitHub invite to the repo (check your email).
2. Install [Node.js](https://nodejs.org) if you don't have it (the "LTS" button).

---

## Mission 1: Get the code onto your computer 📥
> "Clone github.com/isis-big3/big-migration-lab into my Documents folder and open it."

This downloads the whole project, plus its history, into a folder on your computer. You only clone once.

✅ **Done when** you have a `big-migration-lab` folder in Documents.

---

## Mission 2: Run it on your computer 🖥️
> "Start the app with npm start and give me the link."

Open **http://localhost:4000**. This is the app running on *your* computer, not the internet. Only you can see it.

✅ **Done when** you see the Big 3 Crew Wall in your browser.

---

## Mission 3: Make your branch 🌿
A branch is your own copy to experiment in. `main` (the live site) isn't touched until your pull request is merged.

> "Pull the latest changes from main, then create a branch called feature/&lt;your-first-name&gt;-card and switch to it."

✅ **Done when** Claude confirms you're on `feature/<your-name>-card`.

---

## Mission 4: Add your card and test it 🧪
> "Add my card to the crew wall. Copy crew/example.json to crew/&lt;first-last&gt;.json. My name is ___, my role is ___, my emoji is ___, my colour is ___ (orange, blue, purple, green, pink or yellow) and my message is: ___"

Refresh **http://localhost:4000**. Can you see your card? Try changing your colour, save, and refresh again.

Then run the robot checker:

> "Run npm test and explain the result."

✅ **Done when** you see your card on your computer and `npm test` says **"All cards look good!"**

---

## Mission 5: Push and open your pull request 📬
A **commit** is a save point with a note. **Push** uploads it to GitHub. A **pull request (PR)** asks for your branch to be merged into `main`.

> "Show me what you changed in plain English. Check there are no API keys or .env files. Then commit with a clear message, push my branch, and open a pull request into main using the template."

Open the PR link on GitHub and look at:
- **Files changed**: exactly the lines you changed (green = added).
- **Checks**: the robot checker runs `npm test` for you. Wait for the green tick ✅.
- **Preview**: after a minute, Vercel comments with a **Visit Preview** link. That's your change online, before it's merged.

Ask the lab admin (or a buddy) to approve it. Once approved, **you** click **Merge pull request**.

✅ **Done when** your PR shows **Merged** and, a minute later, your card is on the [live site](https://big-migration-lab.vercel.app).

---

## Mission 6: Pull everyone else's changes 🔄
Other people's cards are being merged too. Your computer doesn't get them automatically: you have to **pull**.

> "Switch back to main, pull the latest changes, and tell me in plain English what's new."

Refresh **http://localhost:4000**. You should now see everyone's cards, not just yours.

✅ **Done when** you see other people's cards on your computer.

---

## Bonus Mission 7: Break it, then undo it 💥
Do this **before** you click Merge in Mission 5, on the same pull request.

> "Change my card's colour to 'rainbow', commit and push it to my branch."

On your PR, the check turns into a red ❌ and the Vercel preview fails. Click **Details** to read why. Then:

> "Show me the recent commits on my branch and revert the one that broke my card. Push the fix."

Watch it turn green ✅ again, then carry on with the merge.

✅ **Done when** you've seen red turn green.

---

## Golden rules
- **Never commit secrets.** Passwords, API keys and `.env` files never go in GitHub.
- **Never push straight to `main`.** Everything goes in through a pull request.
- Only edit **your own** card file.
- If Claude mentions **force push**, **reset** or **delete branch**: stop and ask the lab admin.

## Stuck?
Tell Claude exactly what you see ("The check has a red cross and says ...") and ask it to explain. Still stuck? Ask the lab admin.
