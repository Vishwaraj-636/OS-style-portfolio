# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

## Project: MacOS Portfolio

This repository is a macOS-style portfolio UI built with React and Vite. It includes a Dock, Nav, and multiple draggable windows (implemented with `react-rnd`). A small in-app terminal uses `react-console-emulator`.

### Run (development)

Install and start the dev server:

```bash
npm install
npm run dev
```

Open http://localhost:5173 (or the port shown by Vite).

### CLI Terminal (in-app)

- The terminal component is provided by `react-console-emulator` and is rendered inside a draggable `MacWindow`.
- Available demo commands (type `help` inside the terminal):
	- `about` — short bio
	- `projects` — list example projects
	- `resume` — resume link
	- `contact` — contact info
	- `github` — GitHub profile URL
	- `echo <text>` — echoes the text back
	- `help` — lists commands

The terminal shows a multi-line welcome message on load that lists the available commands.

### Notes / Troubleshooting

- Static assets in `public/` are referenced from the root in CSS/JS (e.g. `/navbar-icon/wifi.svg`).
- If the terminal fails to render with an "Element type is invalid" error, the bundler may wrap CommonJS exports. The code imports the package safely; if the problem persists try clearing Vite cache (`node_modules/.vite`) and restarting the dev server.

### File locations

- Windows styles: `src/components/Windows/window.scss`
- CLI component: `src/components/Windows/Cli.jsx` and styles `src/components/Windows/Cli.scss`

If you want this README expanded with deployment steps, tests, or CI, tell me what to include.
