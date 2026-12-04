# 🎓 Temari (ተማሪ) · Learn & Quiz

A fun learning app for Ethiopian students. It starts with **Grade 9 (new curriculum)**, and Grades 6–12 are planned.

Built with plain **HTML, CSS and JavaScript**. No frameworks, no build step.

## Features

- **10 subjects:** Mathematics, Physics, Chemistry, Biology, English, Geography, History, Citizenship, Economics, Information Technology (about 190 questions)
- **Topics per subject**, following the Grade 9 units (e.g. Maths → Number System, Trigonometry, Vectors…)
- **3 ways to learn:**
  - 🧠 **Practice:** no timer, with an explanation after every answer
  - ⏱️ **Challenge:** 20 s per question, with bonus XP for speed
  - 🃏 **Flashcards:** flip cards to study, then "Test myself"
- 🗓️ **Daily Challenge:** the same 10 questions for everyone each day, with a day streak and a 🟩🟥 result grid
- 🔁 **Fix My Mistakes:** every wrong answer goes into a review pile until you get it right
- **XP, 13 levels, 🔥 answer streaks, 9 badges** and a mastery bar for every subject and topic
- 🎯 50:50 lifeline, keyboard play (`1`–`4`, `5`, `Enter`, `Esc`), dark mode, sounds, confetti and a phone-friendly layout
- Progress is saved in your own browser (`localStorage`). There are no accounts and no tracking.

## Run it

Open `index.html` through any local web server, or put it on GitHub Pages.

## Add questions or subjects

Questions live in `data/science.js` and `data/social.js`:

```js
{ t: "Topic name", q: "Your question?", o: ["RIGHT answer", "wrong", "wrong", "wrong"], e: "Short explanation." },
```

Always put the **right answer first**. The app shuffles the options. A new topic name creates a new topic chip automatically.

To add a subject, push a new object (`id`, `name`, `icon`, `color`, `blurb`, `questions`) onto `TEMARI.subjects`.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page shell |
| `styles.css` | Design, dark mode, responsive layout |
| `app.js` | Screens, quiz engine, XP/levels, badges, daily challenge, flashcards |
| `data/*.js` | Question banks |

> The questions were written to match Grade 9 topics but are not copied from the textbook. Teachers should review them before using them in class.
