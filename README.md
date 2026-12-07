# 🎯 FocusFlow — Open Source Productivity Mini App

> A tiny, free and open source app that combines a to-do list with a Pomodoro focus timer.
> No framework, no backend, no build step — just HTML, CSS and vanilla JavaScript.

Built for **MLH Global Hack Week: Open Source Week** as a beginner-friendly first open source project:
easy to read, easy to run, and easy to contribute to.

![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
![No dependencies](https://img.shields.io/badge/dependencies-0-blue.svg)
![Vanilla JS](https://img.shields.io/badge/built%20with-vanilla%20JS-yellow.svg)

## ✨ Features

- 📝 **Task list** — add, complete and delete tasks; clear all completed tasks in one click
- 💾 **Auto-save** — tasks and focus sessions are saved in your browser with `localStorage`, so they survive a refresh
- ⏱️ **Pomodoro timer** — 25-minute focus, 5-minute short break and 15-minute long break modes, with start / pause / reset
- 📊 **Progress stats** — see how many tasks you have completed and how many focus sessions you have finished
- 📱 **Responsive** — works on phone and desktop, and works offline after the first load

## 🌐 Live demo

**Try FocusFlow right now, no install needed: https://congcuaiveo3-a11y.github.io/focusflow-ghw/**

The demo is hosted on GitHub Pages from this repository. Add a task, start the 25-minute timer, refresh the page — your tasks are still there.

## 🚀 Try it out

**Option 1 — just open it:**
Download this repository and open `index.html` in any browser. That's it.

**Option 2 — run a local server:**

```bash
git clone https://github.com/congcuaiveo3-a11y/focusflow-ghw.git
cd focusflow-ghw
python3 -m http.server 8000
# then open http://localhost:8000
```

**Option 3 — GitHub Pages:**
Fork this repo, go to **Settings → Pages**, choose *Deploy from a branch → main / (root)*, and your own copy is live on the web.

## 📁 Project structure

```
focusflow-ghw/
├── index.html    # App layout and content
├── style.css     # All styling (responsive, no framework)
├── app.js        # Task list + Pomodoro timer logic (vanilla JS)
├── README.md
├── CONTRIBUTING.md
└── LICENSE       # MIT
```

## 🛠️ Built with

- HTML5
- CSS3
- Vanilla JavaScript (ES6, `localStorage`, `setInterval`)
- No libraries, no build tools, no tracking

## 🤝 Contributing

Contributions are welcome — this project exists to be a friendly first contribution.
See [CONTRIBUTING.md](CONTRIBUTING.md) for how to get started. Good first ideas:

- Add a dark mode toggle
- Add a sound notification when the timer finishes
- Add task priorities or due dates
- Translate the UI into another language

## 📜 License

MIT License — see [LICENSE](LICENSE). Fork it, change it, ship your own version.

## 🙏 Acknowledgements

Created during MLH Global Hack Week: Open Source Week (December 4–10, 2026).
