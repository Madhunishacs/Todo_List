# Flowly — Personal Productivity Workspace

Flowly is a responsive, browser-based productivity dashboard built with HTML, CSS and vanilla JavaScript. Its visual identity combines Bordeaux (`#6C151E`), forest green (`#0F3D3A`) and cream (`#F5DABF`).

## Features
- Add, complete, delete and filter tasks
- Optional due dates and task priorities
- Task counters and completion insights
- Calendar view with tasks grouped by due date
- Pomodoro focus timer with focus, short-break and long-break modes
- Daily habit check-ins for water, movement and reading
- Create and delete sticky notes
- Light/dark theme toggle
- Responsive layout for desktop, tablet and mobile
- Data persistence with browser LocalStorage

## Run locally
1. Download and extract the ZIP.
2. Open the `Flowly` folder in Visual Studio Code.
3. Open `index.html` with the VS Code Live Server extension, or double-click `index.html` to open it in a browser.
4. Start adding tasks. Your data is saved in the browser on that device.

## Project files
- `index.html` — page structure and application views
- `style.css` — responsive styling and colour theme
- `script.js` — task management, LocalStorage, calendar, notes, habits and timer logic

## How data is saved
The app stores its workspace as JSON in LocalStorage under the key `flowly_workspace_v1`. It uses `JSON.stringify()` when saving and `JSON.parse()` inside a `try/catch` when loading. Task text and note content are inserted as text-safe escaped content rather than trusted HTML.

## Notes
- This is a front-end project; no server or database is required.
- LocalStorage is specific to the browser and device being used. Clearing browser site data will remove saved Flowly data.
- The Google Fonts import requires an internet connection; the site remains usable with fallback fonts if it is unavailable.
