# Big Migration Lab: your missions

You'll practise the basics of working on an app with Git and GitHub:

> **get the code → run it on your computer → change it → commit & push → see it live → pull everyone else's changes**

You don't need to type Git commands. Open **Claude Code** and tell Claude what you want. The prompts below are ready to copy. Claude already knows the rules for this repo (they're in `CLAUDE.md`).

**Time:** about 30 minutes. Missions 5–6 are bonus.

**The live site** (no login needed): https://big-migration-lab.vercel.app
It updates by itself about a minute after anyone pushes to `main`.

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

## Mission 3: Add your card and test it 🧪
> "Add my card to the crew wall. Copy crew/example.json to crew/&lt;first-last&gt;.json. My name is ___, my role is ___, my emoji is ___, my colour is ___ (orange, blue, purple, green, pink or yellow) and my message is: ___"

Refresh **http://localhost:4000**. Can you see your card? Try changing your colour, save, and refresh again.

Then run the robot checker:

> "Run npm test and explain the result."

✅ **Done when** you see your card on your computer and `npm test` says **"All cards look good!"**

---

## Mission 4: Commit, push, and see it live 🚀
A **commit** is a save point with a note. **Push** uploads your save points to GitHub.

> "Show me what you changed in plain English. Check there are no API keys or .env files. Then commit with a clear message and push to main."

Then:
- On GitHub, click **Commits** to see your save point in the history.
- After about a minute, open the **live site**: https://big-migration-lab.vercel.app. Your card is on the internet.

✅ **Done when** your card is on the live site.

---

## Mission 5: Pull everyone else's changes 🔄
Other people are pushing their cards too. Your computer doesn't get them automatically: you have to **pull**.

> "Pull the latest changes from main, tell me in plain English what's new, then restart the app."

Refresh **http://localhost:4000**. You should now see everyone's cards, not just yours.

> Tip: if a push ever says it was **rejected**, someone pushed before you. Ask Claude: "Pull the latest changes, then push again."

✅ **Done when** you see other people's cards on your computer.

---

## Bonus Mission 6: Break it, then undo it 💥
> "Change my card's colour to 'rainbow', commit and push it to main."

Then look at:
- **GitHub → Actions**: a red ❌. Click it to read why ("colour must be one of ...").
- **The live site**: still shows your old card. Vercel runs the same check before it updates the site, so a broken change never goes live.

Now undo it:

> "Show me the recent commits and revert the one that broke my card. Push the fix to main."

✅ **Done when** the ❌ turns green ✅ again.

---

## Golden rules
- **Never commit secrets.** Passwords, API keys and `.env` files never go in GitHub.
- **Pull before you start**, so you're working on the latest version.
- Only edit **your own** card file.
- If Claude mentions **force push**, **reset** or **delete branch**: stop and ask the lab admin.

## Stuck?
Tell Claude exactly what you see ("The push was rejected and it says ...") and ask it to explain. Still stuck? Ask the lab admin.
